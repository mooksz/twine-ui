/*
 * Twine UI ships every spec for Vitest and for Jest. The Vitest spec is the
 * one you write; this script generates its Jest copy next to it
 * (`Button.spec.tsx` → `Button.jest.spec.tsx`), changing only what Jest needs.
 * Specs use what both runners have (`toHaveBeenCalledTimes(1)`, not
 * `toHaveBeenCalledOnce()`), so neither runner needs glue to run them.
 *
 *   node scripts/generate-jest-specs.mjs           writes every copy, deletes a copy without an original
 *   node scripts/generate-jest-specs.mjs --check   writes nothing, fails if a copy is missing, stale or orphaned
 */
import { existsSync, globSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';
import prettier from 'prettier';

const IGNORED_DIRECTORIES = new Set(['node_modules', '.next', 'coverage', 'storybook-static']);
const JEST_SUFFIX = /\.jest\.spec\.tsx?$/;
const SPEC_SUFFIX = /\.spec\.(tsx?)$/;

function isIgnored(path) {
    return path.split(/[\\/]/).some(segment => IGNORED_DIRECTORIES.has(segment));
}

/**
 * Every `*.spec.{ts,tsx}` in the repo, `.storybook/` included (a `**` glob
 * skips dot-directories).
 */
function findSpecs() {
    const specs = globSync(['**/*.spec.{ts,tsx}', '.storybook/**/*.spec.{ts,tsx}'], { exclude: isIgnored });

    return [...new Set(specs)].filter(spec => !isIgnored(spec)).sort();
}

function toJestPath(vitestPath) {
    return vitestPath.replace(SPEC_SUFFIX, '.jest.spec.$1');
}

/**
 * `import { describe, expect, it, vi } from 'vitest';` is dropped: Jest
 * provides its test functions as globals.
 */
const VITEST_IMPORT = /^import \{[^}]+\} from 'vitest';\n/m;

/**
 * Vitest-only matchers: a spec uses the ones both runners have instead, e.g.
 * `toHaveBeenCalledTimes(1)` for `toHaveBeenCalledOnce()`.
 */
const VITEST_ONLY_MATCHERS =
    /\.(toHaveBeenCalledOnce|toHaveBeenCalledExactlyOnceWith|toBeOneOf|toSatisfy|toHaveBeenCalledBefore|toHaveBeenCalledAfter)\(/;

/**
 * `vi.stubEnv('NAME', value)` → Jest has no `stubEnv`: it replaces
 * `process.env` with a copy holding the stubbed value, and `restoreAllMocks`
 * puts the original back.
 */
function rewriteStubEnv(source) {
    return source.replace(/vi\.stubEnv\(([^,]+), (.+)\);$/gm, (_match, name, value) => {
        const key = /^'(\w+)'$/.exec(name)?.[1] ?? `[${name}]`;

        return `jest.replaceProperty(process, 'env', { ...process.env, ${key}: ${value} });`;
    });
}

/**
 * Jest compiles specs to CommonJS, which reads a mocked module's default
 * export as the whole module unless the mock is marked as an ES module. Only
 * a factory returning an object literal is rewritten: any other `vi.mock`
 * fails the generator rather than slip through as a plain `jest.mock`.
 */
function rewriteMocks(source) {
    const rewritten = source.replace(/vi\.mock\(([^,]+), \(\) => \(\{/g, 'jest.mock($1, () => ({ __esModule: true,');
    if (rewritten.includes('vi.mock(')) {
        throw new Error(
            'a vi.mock factory that returns no object literal: rewrite it in scripts/generate-jest-specs.mjs',
        );
    }

    return rewritten;
}

/**
 * Jest compiles specs to CommonJS, which has no `import.meta`: the file's URL
 * comes from `__filename`.
 */
function rewriteImportMetaUrl(source) {
    if (!source.includes('import.meta.url')) return source;

    return `import { pathToFileURL } from 'node:url';\n${source.replaceAll('import.meta.url', 'pathToFileURL(__filename).href')}`;
}

/**
 * The rewrites from Vitest to Jest, in order. Each only changes what Jest
 * can't run as it is.
 */
const REWRITES = [
    // A per-file environment is a docblock in Jest, a line comment in Vitest.
    [/^\/\/ @vitest-environment (\w+)$/m, '/** @jest-environment $1 */'],
    [VITEST_IMPORT, ''],
    /*
     * Jest hoists `jest.mock` above the imports, but its factory runs lazily,
     * so a value it reads only has to exist by the time the mock is called.
     */
    [/vi\.hoisted\(\(\) => (.+)\);$/gm, '$1;'],
    rewriteStubEnv,
    /*
     * Also restores any spy, which Vitest's `unstubAllEnvs` leaves alone: the
     * specs only call it in an `afterEach`, where every spy is done.
     */
    [/vi\.unstubAllEnvs\(\)/g, 'jest.restoreAllMocks()'],
    rewriteMocks,
    [/\bvi\./g, 'jest.'],
    rewriteImportMetaUrl,
];

/**
 * Moves the environment docblock back to the top: Jest only reads a docblock
 * that opens the file.
 */
function hoistDocblock(source) {
    const docblock = /^\/\*\* @jest-environment \w+ \*\/\n/m.exec(source)?.[0];

    return docblock ? docblock + source.replace(docblock, '') : source;
}

/**
 * The Jest copy of a Vitest spec. Throws on anything Vitest-specific that no
 * rewrite covers, so a new Vitest API fails the generator, not the Jest run.
 */
async function generateJestSpec(vitestPath) {
    const vitestSource = readFileSync(vitestPath, 'utf8');
    let rewritten;
    try {
        rewritten = REWRITES.reduce(
            (source, rewrite) => (typeof rewrite === 'function' ? rewrite(source) : source.replace(...rewrite)),
            vitestSource,
        );
    } catch (error) {
        throw new Error(`${vitestPath}: ${error.message}`, { cause: error });
    }
    const header = `// Generated from ${basename(vitestPath)} by \`pnpm jest:sync\`: edit that file, not this one.\n`;
    const jestSource = hoistDocblock(header + rewritten);

    const leftover = /\bvi\.\w+|'vitest'|@vitest[\w-]*/.exec(jestSource) ?? VITEST_ONLY_MATCHERS.exec(jestSource);
    if (leftover) {
        throw new Error(`${vitestPath}: no Jest rewrite for "${leftover[0]}" (scripts/generate-jest-specs.mjs)`);
    }

    const prettierConfig = await prettier.resolveConfig(vitestPath);

    return prettier.format(jestSource, { ...prettierConfig, filepath: toJestPath(vitestPath) });
}

const isCheck = process.argv.includes('--check');
const specs = findSpecs();
const vitestSpecs = specs.filter(spec => !JEST_SUFFIX.test(spec));
const expectedJestSpecs = new Set(vitestSpecs.map(toJestPath));
const problems = [];

for (const vitestPath of vitestSpecs) {
    const jestPath = toJestPath(vitestPath);
    const jestSource = await generateJestSpec(vitestPath);
    const currentJestSource = existsSync(jestPath) ? readFileSync(jestPath, 'utf8') : undefined;

    if (currentJestSource === jestSource) continue;

    if (isCheck) {
        problems.push(`${currentJestSource === undefined ? 'missing' : 'stale'}: ${jestPath}`);
        continue;
    }

    writeFileSync(jestPath, jestSource);
}

for (const orphan of specs.filter(spec => JEST_SUFFIX.test(spec) && !expectedJestSpecs.has(spec))) {
    if (isCheck) {
        problems.push(`no Vitest original: ${orphan}`);
        continue;
    }

    rmSync(orphan);
}

if (problems.length > 0) {
    console.error(`The Jest copies are out of sync with their Vitest specs:\n  ${problems.join('\n  ')}`);
    console.error('Run `pnpm jest:sync` to regenerate them (scripts/generate-jest-specs.mjs).');
    process.exit(1);
}
