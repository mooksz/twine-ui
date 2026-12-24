/*
 * Writes which files each component in components/ needs besides its own
 * directory: everything it imports, directly or through the components, hooks
 * and other files it uses. Storybook shows the list on the component's docs page.
 *
 *   node scripts/generate-component-needs.mjs           writes the lists
 *   node scripts/generate-component-needs.mjs --check   writes nothing, fails if a list is out of date
 */
import { existsSync, globSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import prettier from 'prettier';
import ts from 'typescript';

const OUTPUT = '.storybook/consts/component-needs.ts';
const DICTIONARY = 'dictionary/dictionary.ts';
const MESSAGES = 'dictionary/messages.ts';

const NOT_COPIED = /\.(spec|test|stories)\.tsx?$|\/story-examples\//;
const DOCS_TITLE = /(?:^ {4}title: '|^<Meta title=")((?:Atoms|Molecules|Internals)\/[^'"/]+)/m;

/** The kinds of files a component can need, in the order the docs page lists them. */
const KINDS = [
    { label: 'Components', pattern: /^components\/\w+\/[\w-]+/, isDirectory: true },
    { label: 'Hooks', pattern: /^hooks\/[\w-]+/, isDirectory: true },
    { label: 'Providers', pattern: /^providers\/[\w-]+/, isDirectory: true },
    { label: 'Utils', pattern: /^utils\/.+/ },
    { label: 'Types', pattern: /^types\/.+/ },
    { label: 'Consts', pattern: /^consts\/.+/ },
    { label: 'Dictionary', pattern: /^(dictionary|features\/[\w-]+\/dictionary)\/.+/ },
    { label: 'Sass partials', pattern: /^styles\/.+\.scss$/ },
];

/** What to copy to get a file: its directory for a component, hook or provider, the file itself for the rest. */
function toNeed(file) {
    const kind = KINDS.find(({ pattern }) => pattern.test(file));
    if (!kind) throw new Error(`${file}: no kind of file for it in scripts/generate-component-needs.mjs`);

    return { label: kind.label, path: kind.isDirectory ? `${kind.pattern.exec(file)[0]}/` : file };
}

function filesOf(path) {
    if (!path.endsWith('/')) return [path];

    return globSync(`${path}**/*.{ts,tsx,scss}`).filter(file => !NOT_COPIED.test(file));
}

const { options: compilerOptions } = ts.parseJsonConfigFileContent(
    ts.readConfigFile('tsconfig.json', ts.sys.readFile).config,
    ts.sys,
    process.cwd(),
);

/** The file of this repo an import points to, through tsconfig.json's aliases too. Undefined for a package. */
function resolveImport(file, specifier) {
    if (specifier.endsWith('.scss')) return join(dirname(file), specifier);

    const { resolvedModule } = ts.resolveModuleName(specifier, resolve(file), compilerOptions, ts.sys);
    if (!resolvedModule) throw new Error(`${file}: can't find "${specifier}"`);

    return resolvedModule.isExternalLibraryImport
        ? undefined
        : relative(process.cwd(), resolvedModule.resolvedFileName);
}

function resolveSassImport(file, specifier) {
    const path = join(dirname(file), specifier);
    const partial = join(dirname(path), `_${basename(path)}.scss`);
    if (!existsSync(partial)) throw new Error(`${file}: can't find "${specifier}"`);

    return partial;
}

/** Each namespace's file, read from messages.ts: `alert: ALERT` and its import. */
function readNamespaceFiles() {
    const source = readFileSync(MESSAGES, 'utf8');
    const files = new Map(
        [...source.matchAll(/^import \{ (\w+) \} from '(.+)';$/gm)].map(([, name, specifier]) => [
            name,
            resolveImport(MESSAGES, specifier),
        ]),
    );

    return new Map([...source.matchAll(/^ {4}(\w+): (\w+),$/gm)].map(([, key, name]) => [key, files.get(name)]));
}

const namespaceFiles = readNamespaceFiles();

/** The file of the namespace a dictionary() call reads: the part of its key before the first dot. */
function resolveNamespace(file, call) {
    const namespace = /^['"`](\w+)\./.exec(call.arguments[0].getText())?.[1];
    if (!namespaceFiles.has(namespace)) {
        throw new Error(`${file}: can't tell which namespace ${call.getText()} reads`);
    }

    return namespaceFiles.get(namespace);
}

/** Every file of this repo that a TypeScript file imports, and the dictionary namespaces it reads. */
function findTypeScriptImports(file, source) {
    const found = [];

    function visit(node) {
        if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier) {
            found.push(resolveImport(file, node.moduleSpecifier.text));
        }

        if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
            found.push(resolveImport(file, node.arguments[0].text));
        }

        if (ts.isCallExpression(node) && node.expression.getText() === 'dictionary') {
            found.push(resolveNamespace(file, node));
        }

        ts.forEachChild(node, visit);
    }

    visit(ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true));

    // dictionary.ts imports every namespace: a component only needs the ones it reads.
    return found.filter(imported => imported && !(file === DICTIONARY && imported === MESSAGES));
}

function findSassImports(file, source) {
    return [...source.matchAll(/^@use '([\w./-]+)'/gm)].map(([, specifier]) => resolveSassImport(file, specifier));
}

function findImports(file) {
    const source = readFileSync(file, 'utf8');

    return file.endsWith('.scss') ? findSassImports(file, source) : findTypeScriptImports(file, source);
}

function findNeeds(directory) {
    const own = toNeed(`${directory}/`).path;
    const needs = new Map([[own, undefined]]);
    const queue = [own];

    while (queue.length > 0) {
        for (const file of filesOf(queue.shift())) {
            for (const imported of findImports(file)) {
                const { label, path } = toNeed(imported);
                if (needs.has(path)) continue;

                needs.set(path, label);
                queue.push(path);
            }
        }
    }

    return KINDS.map(({ label }) => ({
        label,
        paths: [...needs.keys()].filter(path => needs.get(path) === label).sort(),
    })).filter(({ paths }) => paths.length > 0);
}

function readDocsTitle(file) {
    return DOCS_TITLE.exec(readFileSync(file, 'utf8'))?.[1];
}

/** Each docs page's component, `Atoms/Button`, and its directory. */
function findDocumentedComponents() {
    const components = new Map();
    for (const file of globSync('components/**/*.stories.tsx')) {
        const title = readDocsTitle(file);
        if (!title) throw new Error(`${file}: no title under Atoms, Molecules or Internals`);

        components.set(title, dirname(file));
    }

    for (const file of globSync('docs/storybook/*.mdx')) {
        const title = readDocsTitle(file);
        if (!title) continue;

        const name = basename(file, '.mdx');
        const component = globSync(`components/*/*/${name}.tsx`)[0];
        if (!component) throw new Error(`${file}: no component called ${name}`);

        components.set(title, dirname(component));
    }

    return [...components].sort(([a], [b]) => a.localeCompare(b, 'en'));
}

async function generate() {
    const needs = Object.fromEntries(
        findDocumentedComponents().map(([title, directory]) => [title, findNeeds(directory)]),
    );
    const source = `// Generated from the components' imports by \`pnpm needs:sync\`: don't edit it by hand.
type ComponentNeed = { label: string; paths: string[] };

/** What each component needs besides its own directory, by its title in Storybook. */
export const COMPONENT_NEEDS: Record<string, ComponentNeed[] | undefined> = ${JSON.stringify(needs)};
`;

    return prettier.format(source, { ...(await prettier.resolveConfig(OUTPUT)), filepath: OUTPUT });
}

const isCheck = process.argv.includes('--check');
const generated = await generate();

if (!isCheck) writeFileSync(OUTPUT, generated);

if (readFileSync(OUTPUT, 'utf8') !== generated) {
    console.error(`${OUTPUT} is out of date. Run \`pnpm needs:sync\` to regenerate it.`);
    process.exit(1);
}
