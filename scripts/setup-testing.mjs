/*
 * Run once after forking Twine UI, or in a clone of it before copying from
 * it. Every spec comes for Vitest (`Button.spec.tsx`) and as a Jest copy
 * (`Button.jest.spec.tsx`); this keeps
 * one runner and one spec suffix and leaves the project as if it had only ever
 * had those: the other runner's specs, config, setup files, dependencies,
 * scripts, CI check and docs go, the specs are renamed, and the script
 * deletes itself.
 *
 *   pnpm setup:testing                                asks which runner and suffix
 *   pnpm setup:testing --runner jest --suffix test    asks nothing
 *   pnpm setup:testing:check                          changes nothing, fails if any choice would
 *
 * Every text edit is checked before anything changes: if a file no longer
 * holds what an edit expects, the script stops and changes nothing. The
 * check (run in CI) plans every choice that way, so an edit to a file the
 * script rewrites fails the PR that makes it, not a later setup.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, globSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { stdin, stdout } from 'node:process';
import { createInterface } from 'node:readline/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const RUNNERS = {
    vitest: { name: 'Vitest', files: ['vitest.config.ts', 'vitest.setup.ts'] },
    jest: { name: 'Jest', files: ['jest.config.ts', 'jest.setup.ts', 'jest.environment.ts'] },
};

/**
 * The dependencies only one runner uses. Everything else (Testing Library,
 * jest-dom, jsdom, axe-core) both use.
 */
const RUNNER_DEPENDENCIES = {
    vitest: ['vitest', '@vitest/coverage-v8', '@vitest/eslint-plugin', '@vitejs/plugin-react', 'vitest-axe'],
    jest: [
        'jest',
        '@jest/environment',
        '@jest/environment-jsdom-abstract',
        '@types/jest',
        '@types/jest-axe',
        '@types/jsdom',
        'eslint-plugin-jest',
        'jest-axe',
    ],
};

const SUFFIXES = ['spec', 'test'];

/**
 * The scripts that only exist because both runners live side by side, and
 * this one's own.
 */
const SIDE_BY_SIDE_SCRIPTS = [
    'test:jest',
    'test:jest:coverage',
    'jest:sync',
    'jest:check',
    'setup:testing',
    'setup:testing:check',
];

const JEST_SCRIPTS = { test: 'jest', 'test:watch': 'jest --watch', 'test:coverage': 'jest --coverage' };

const GENERATOR = 'scripts/generate-jest-specs.mjs';
const SELF = fileURLToPath(import.meta.url);

const IGNORED_DIRECTORIES = new Set(['node_modules', '.next', 'coverage', 'storybook-static', '.git']);
const TEXT_FILE = /\.(tsx?|mjs|js|json|mdx?|ya?ml|s?css)$/;
const JEST_COPY = /\.jest\.spec\.(tsx?)$/;
const VITEST_SPEC = /(?<!\.jest)\.spec\.(tsx?)$/;
const GENERATED_HEADER = /^\/\/ Generated from .+ by `pnpm jest:sync`: edit that file, not this one\.\n/m;

/**
 * A spec file name, or a glob for them, in config and docs: `Button.spec.tsx`,
 * `*.spec.{ts,tsx}`.
 */
const SPEC_SUFFIX_REFERENCE = /\.spec\.(tsx?\b|\{ts,tsx\})/g;

function isIgnored(path) {
    return path.split(/[\\/]/).some(segment => IGNORED_DIRECTORIES.has(segment));
}

/**
 * Every file in the project, dot-directories included (a `**` glob skips
 * them).
 */
function findFiles() {
    const paths = globSync(['**/*', '.storybook/**/*', '.github/**/*'], { exclude: isIgnored });

    return [...new Set(paths)].filter(path => !isIgnored(path) && statSync(path).isFile()).sort();
}

/**
 * Asks until the answer is one of `answers`, unless the flag already gave
 * one. Reads every answer from one line iterator, so answers piped in all
 * arrive.
 */
async function ask(options) {
    const { question, answers, flag, answerLines } = options;
    if (answers.includes(flag)) return flag;
    if (flag !== undefined) throw new Error(`"${flag}" isn't one of: ${answers.join(', ')}`);

    for (;;) {
        stdout.write(`${question} (${answers.join('/')}) `);
        const { value, done } = await answerLines.next();
        if (done) throw new Error('No answer: pass --runner and --suffix to run without questions.');

        const answer = value.trim().toLowerCase();
        if (answers.includes(answer)) return answer;
    }
}

/**
 * The planned changes, applied only once every one of them is known to work.
 */
function createPlan() {
    const contents = new Map();
    const deletions = new Set();
    const renames = new Map();

    function read(path) {
        return contents.get(path) ?? readFileSync(path, 'utf8');
    }

    return {
        contents,
        deletions,
        renames,
        read,
        write(path, source) {
            contents.set(path, source);
        },
        /**
         * Replaces text that must occur exactly once, so an edit never lands
         * in the wrong place or silently does nothing.
         */
        replace(path, find, replacement) {
            const source = read(path);
            const count = source.split(find).length - 1;
            if (count !== 1) {
                throw new Error(`${path}: expected this once, found it ${count} times:\n${find}`);
            }

            contents.set(
                path,
                source.replace(find, () => replacement),
            );
        },
        remove(path) {
            contents.delete(path);
            deletions.add(path);
        },
        rename(from, to) {
            contents.set(to, read(from));
            contents.delete(from);
            renames.set(from, to);
        },
    };
}

function planPackageJson(setup) {
    const { plan, runner } = setup;
    const packageJson = JSON.parse(plan.read('package.json'));
    for (const script of SIDE_BY_SIDE_SCRIPTS) delete packageJson.scripts[script];
    if (runner === 'jest') Object.assign(packageJson.scripts, JEST_SCRIPTS);

    plan.write('package.json', `${JSON.stringify(packageJson, null, 4)}\n`);
}

function planSideBySideConfig(plan) {
    plan.replace(
        '.github/workflows/ci.yml',
        `                # jest:check fails when a Jest copy of a spec is missing or out of
                # date (scripts/generate-jest-specs.mjs). setup:testing:check fails
                # when scripts/setup-testing.mjs no longer matches the files it edits.
                # needs:check fails when a component's Needs list is out of date
                # (scripts/generate-component-needs.mjs).
                check:
                    [
                        typecheck,
                        test:coverage,
                        test:jest:coverage,
                        jest:check,
                        setup:testing:check,
                        needs:check,
                        lint,
                        knip,
                        build,
                    ]`,
        `                # needs:check fails when a component's Needs list is out of date
                # (scripts/generate-component-needs.mjs).
                check: [typecheck, test:coverage, needs:check, lint, knip, build]`,
    );
    plan.replace(
        'lint-staged.config.mjs',
        `    // A changed spec needs its Jest copy regenerated (\`pnpm jest:sync\`): fails the commit until it is.
    '*.spec.{ts,tsx}': () => 'pnpm jest:check',
`,
        '',
    );
    plan.remove(GENERATOR);
}

/**
 * Removes one runner's spec rules from the ESLint config: the const, found by
 * its name, with the comment above it, and its entry in the config.
 */
function planRemoveSpecRules(options) {
    const { plan, name } = options;
    const path = 'eslint.config.mjs';
    const declaration = new RegExp(`\\n// .+\\nconst ${name} = \\{\\n[\\s\\S]+?\\n\\};\\n`).exec(plan.read(path));
    if (!declaration) throw new Error(`${path}: no \`const ${name}\``);

    plan.replace(path, declaration[0], '');
    plan.replace(path, `    ${name},\n`, '');
}

function planVitestConfig(plan) {
    plan.replace(
        'vitest.config.ts',
        "import { configDefaults, defineConfig } from 'vitest/config';",
        "import { defineConfig } from 'vitest/config';",
    );
    plan.replace(
        'vitest.config.ts',
        `        // The Jest copies (\`*.jest.spec.*\`) run under Jest: \`pnpm test:jest\`.
        exclude: [...configDefaults.exclude, '**/*.jest.spec.{ts,tsx}'],
`,
        '',
    );
    plan.replace(
        'vitest.config.ts',
        `                'jest.setup.ts',
                'jest.environment.ts',
`,
        '',
    );
    plan.replace('eslint.config.mjs', "import jest from 'eslint-plugin-jest';\n", '');
    plan.replace(
        'eslint.config.mjs',
        "'*.config.{js,mjs,ts}', 'jest.environment.ts', '.storybook/*.{ts,tsx}'",
        "'*.config.{js,mjs,ts}', '.storybook/*.{ts,tsx}'",
    );
    planRemoveSpecRules({ plan, name: 'JEST_SPEC_RULES' });
    plan.replace('eslint.config.mjs', "    ignores: ['**/*.jest.spec.{ts,tsx}'],\n", '');
}

function planJestConfig(plan) {
    plan.replace(
        'jest.config.ts',
        `/**
 * Runs the Jest copy of every spec (\`*.jest.spec.{ts,tsx}\`), generated from
 * its Vitest original by \`pnpm jest:sync\`. Mirrors \`vitest.config.ts\`: the
 * same environment, setup and 100% coverage threshold.
 */`,
        `/**
 * Runs every spec in jsdom with jest-dom's matchers, and fails below 100%
 * coverage.
 */`,
    );
    plan.replace(
        'jest.config.ts',
        "testMatch: ['<rootDir>/**/*.jest.spec.{ts,tsx}'],",
        "testMatch: ['<rootDir>/**/*.spec.{ts,tsx}'],",
    );
    plan.replace('jest.config.ts', "        '!vitest.setup.ts',\n", '');
    plan.replace('eslint.config.mjs', "import vitest from '@vitest/eslint-plugin';\n", '');
    planRemoveSpecRules({ plan, name: 'VITEST_SPEC_RULES' });
    plan.replace('eslint.config.mjs', "files: ['**/*.jest.spec.{ts,tsx}'],", "files: ['**/*.spec.{ts,tsx}'],");
    plan.replace('eslint.config.mjs', '// Generated by `vitest run --coverage`:', '// Generated by `jest --coverage`:');
    plan.replace(
        'knip.config.ts',
        "Knip's plugins (Next.js, Vitest, Storybook,",
        "Knip's plugins (Next.js, Jest, Storybook,",
    );
    plan.replace(
        'pnpm-workspace.yaml',
        "esbuild: true # vite's optional peer (vite is here for vitest) — still used for TS/JSX transforms post-Vite-8's move to Rolldown. Also reachable via @storybook/nextjs's webpack chain, but unused there: storybook compiles with SWC, not esbuild.",
        "esbuild: true # reachable via @storybook/nextjs's webpack chain, but unused there: storybook compiles with SWC, not esbuild.",
    );
}

/**
 * Folds the kept runner's section of the style guide's Testing into Testing
 * itself, and drops the other's.
 */
function planStyleGuide(setup) {
    const { plan, runner } = setup;
    const path = 'STYLE_GUIDE.md';
    const { name } = RUNNERS[runner];
    const sections =
        /\n### If you chose Vitest\n\n(?<vitest>[\s\S]+?)\n\n### If you chose Jest\n\n(?<jest>[\s\S]+?)\n(?=\n## )/.exec(
            plan.read(path),
        );
    if (!sections) throw new Error(`${path}: no "If you chose Vitest" and "If you chose Jest" sections`);

    const bullets = sections.groups[runner].split('\n').filter(line => line.startsWith('- '));
    const coverageBullet = bullets.find(line => line.startsWith("- A file that isn't meant to be tested goes in "));
    if (!coverageBullet) throw new Error(`${path}: no "A file that isn't meant to be tested" bullet for ${name}`);
    const coverageExcludes = coverageBullet
        .replace("- A file that isn't meant to be tested goes in ", '')
        .replace(/\.$/, '');

    plan.replace(path, sections[0], '');
    plan.replace(
        path,
        `    - [If you chose Vitest](#if-you-chose-vitest)
    - [If you chose Jest](#if-you-chose-jest)
`,
        '',
    );
    plan.replace(
        path,
        '- Write component tests with **React Testing Library**. Where Vitest and Jest differ, see [If you chose Vitest](#if-you-chose-vitest) and [If you chose Jest](#if-you-chose-jest).',
        [
            '- Write component tests with **React Testing Library**.',
            ...bullets.filter(line => line !== coverageBullet),
        ].join('\n'),
    );
    plan.replace(path, "add it to the runner's coverage excludes.", `add it to ${coverageExcludes}.`);
    plan.replace(path, '`jest.environment.ts` with Jest, ', runner === 'jest' ? '`jest.environment.ts`, ' : '');
}

/**
 * Rewrites Storybook's Testing page for the kept runner, without the section
 * and scripts about running both.
 */
function planTestingPage(setup) {
    const { plan, runner } = setup;
    const path = 'docs/storybook/Testing.mdx';
    const isJest = runner === 'jest';

    const bothRunners = /\n## Vitest or Jest\b.*\n[\s\S]+?\n(?=\n## )/.exec(plan.read(path));
    if (!bothRunners) throw new Error(`${path}: no "Vitest or Jest" section`);
    plan.replace(path, bothRunners[0], '');

    plan.replace(
        path,
        '[Vitest](https://vitest.dev) or [Jest](https://jestjs.io), whichever your project keeps, with',
        isJest ? '[Jest](https://jestjs.io) with' : '[Vitest](https://vitest.dev) with',
    );
    plan.replace(
        path,
        '`next/font` is mocked in `vitest.setup.ts` with Vitest and by `next/jest` with Jest;',
        isJest ? '`next/font` is mocked by `next/jest`;' : '`next/font` is mocked in `vitest.setup.ts`;',
    );
    plan.replace(
        path,
        'goes in `coverage.exclude` in `vitest.config.ts` with Vitest, or in `collectCoverageFrom` in `jest.config.ts` (as a `!` pattern) with Jest.',
        isJest
            ? 'goes in `collectCoverageFrom` in `jest.config.ts`, as a `!` pattern.'
            : 'goes in `coverage.exclude` in `vitest.config.ts`.',
    );
    plan.replace(
        path,
        `- \`pnpm test:jest\` and \`pnpm test:jest:coverage\`: the same for the Jest copies.
- \`pnpm jest:sync\`: regenerates the Jest copies after a spec changes; \`pnpm jest:check\` (CI and the pre-commit hook) fails when one is out of date.
`,
        '',
    );
}

function planReadme(setup) {
    const { plan, runner } = setup;
    const path = 'README.md';
    const { name } = RUNNERS[runner];
    const source = plan.read(path);

    const note = /\n#### Vitest or Jest\n\n.+\n/.exec(source);
    if (!note) throw new Error(`${path}: no "Vitest or Jest" note under What to copy`);
    plan.replace(path, note[0], '');

    const gettingStarted = /\n### Choose a test runner\n[\s\S]+?\n(?=\n## )/.exec(source);
    if (!gettingStarted) throw new Error(`${path}: no "Choose a test runner" section in Getting started`);
    plan.replace(path, gettingStarted[0], '');

    plan.replace(path, '| Vitest or Jest + React Testing Library,', `| ${name} + React Testing Library,`);
    plan.replace(path, '· Vitest or Jest + React Testing Library ·', `· ${name} + React Testing Library ·`);
    plan.replace(
        path,
        '| Vitest or Jest, one run (`pnpm test:watch` keeps watching) |',
        `| ${name}, one run (\`pnpm test:watch\` keeps watching) |`,
    );

    plan.replace(
        'docs/storybook/Introduction.mdx',
        `
Whichever way you pick, always run \`pnpm setup:testing\` once first, in your fork or in a clone before you copy from it. Every spec comes for both Vitest and Jest: the script keeps the runner your project uses and removes the other. The README's Getting started has the details.
`,
        '',
    );
}

/**
 * Deletes the other runner's specs and gives the kept ones the chosen suffix:
 * a Jest copy also loses `.jest` and its "Generated from" line.
 */
function planSpecs(setup) {
    const { plan, files, runner, suffix } = setup;
    const keptSpec = runner === 'jest' ? JEST_COPY : VITEST_SPEC;
    const droppedSpec = runner === 'jest' ? VITEST_SPEC : JEST_COPY;

    // First, as a Jest copy is renamed to its Vitest original's path.
    for (const file of files.filter(path => droppedSpec.test(path))) plan.remove(file);

    for (const file of files.filter(path => keptSpec.test(path))) {
        const source = plan.read(file);
        const keptSource = source.replace(GENERATED_HEADER, '');
        if (keptSource !== source) plan.write(file, keptSource);

        const keptPath = file.replace(keptSpec, `.${suffix}.$1`);
        if (keptPath !== file) plan.rename(file, keptPath);
    }
}

/**
 * `.spec` → `.test` in everything that names a spec or globs for them: the
 * test config, its coverage excludes, the ESLint rules for specs, the docs.
 */
function planTestSuffixReferences(setup) {
    const { plan, files } = setup;
    const keptFiles = files
        .filter(file => !plan.deletions.has(file) && !plan.renames.has(file))
        .concat([...plan.renames.values()]);

    for (const file of keptFiles) {
        if (!TEXT_FILE.test(file) || file === 'pnpm-lock.yaml') continue;

        const source = plan.read(file);
        const renamed = source.replace(SPEC_SUFFIX_REFERENCE, '.test.$1');
        if (renamed !== source) plan.write(file, renamed);
    }
}

function applyPlan(plan) {
    for (const from of plan.renames.keys()) rmSync(from);
    for (const path of plan.deletions) rmSync(path, { force: true });
    for (const [path, source] of plan.contents) writeFileSync(path, source);
}

function runCommand(command, args) {
    execFileSync(command, args, { stdio: 'inherit' });
}

/**
 * Every change keeping `runner` and `suffix` makes, without making any.
 * Throws if a file no longer holds what an edit expects.
 */
function planSetup(options) {
    const { runner, suffix, files } = options;
    const plan = createPlan();
    const setup = { plan, files, runner, suffix };

    planPackageJson(setup);
    planSideBySideConfig(plan);
    if (runner === 'vitest') planVitestConfig(plan);
    if (runner === 'jest') planJestConfig(plan);
    planStyleGuide(setup);
    planReadme(setup);
    planTestingPage(setup);
    for (const file of RUNNERS[droppedRunnerOf(runner)].files) plan.remove(file);
    planSpecs(setup);
    if (suffix === 'test') planTestSuffixReferences(setup);

    return plan;
}

function droppedRunnerOf(runner) {
    return runner === 'vitest' ? 'jest' : 'vitest';
}

/**
 * Plans every runner and suffix, and fails if any of them can't be planned.
 */
function checkEverySetup(files) {
    const failures = [];
    for (const runner of Object.keys(RUNNERS)) {
        for (const suffix of SUFFIXES) {
            try {
                planSetup({ runner, suffix, files });
            } catch (error) {
                failures.push(`--runner ${runner} --suffix ${suffix}: ${error.message}`);
            }
        }
    }

    if (failures.length === 0) return;

    console.error(`scripts/setup-testing.mjs no longer matches the files it edits:\n\n${failures.join('\n\n')}`);
    console.error('\nUpdate the edits in the script to match.');
    process.exit(1);
}

if (!existsSync(GENERATOR)) throw new Error('Twine UI is already set up for one test runner.');

const { values: flags } = parseArgs({
    options: { runner: { type: 'string' }, suffix: { type: 'string' }, check: { type: 'boolean' } },
});
const files = findFiles().filter(file => resolve(file) !== SELF);

if (flags.check) {
    checkEverySetup(files);
    process.exit(0);
}

const prompt = createInterface({ input: stdin });
const answerLines = prompt[Symbol.asyncIterator]();
const runner = await ask({
    question: 'Which test runner do you keep?',
    answers: Object.keys(RUNNERS),
    flag: flags.runner,
    answerLines,
});
const suffix = await ask({
    question: 'Do specs end in .spec or .test?',
    answers: SUFFIXES,
    flag: flags.suffix,
    answerLines,
});
prompt.close();

const plan = planSetup({ runner, suffix, files });

applyPlan(plan);
runCommand('pnpm', ['remove', ...RUNNER_DEPENDENCIES[droppedRunnerOf(runner)]]);
runCommand('pnpm', ['exec', 'prettier', '--write', '--ignore-unknown', '--log-level', 'warn', ...plan.contents.keys()]);
rmSync(SELF);

console.log(`\nTwine UI now tests with ${RUNNERS[runner].name}, in *.${suffix}.{ts,tsx} files. Check it with:`);
console.log('  pnpm typecheck && pnpm test:coverage && pnpm lint && pnpm knip');
