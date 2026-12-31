import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactYouMightNotNeedAnEffect from 'eslint-plugin-react-you-might-not-need-an-effect';
import vitest from '@vitest/eslint-plugin';
import jest from 'eslint-plugin-jest';
import prettier from 'eslint-config-prettier';
import checkFile from 'eslint-plugin-check-file';

// STYLE_GUIDE.md → Props & Component Typing: the remaining props are spread last.
const REST_PROPS_LAST = {
    selector: "JSXSpreadAttribute[argument.name='rest']:not(:last-child)",
    message: 'Spread the remaining props last (STYLE_GUIDE.md → Props & Component Typing).',
};

// STYLE_GUIDE.md → Props & Component Typing: a function declaration destructures its parameters on its first line.
const DESTRUCTURE_IN_BODY = {
    selector: 'FunctionDeclaration > ObjectPattern.params',
    message: 'Destructure the parameter on the first line of the function (STYLE_GUIDE.md → Props & Component Typing).',
};

// STYLE_GUIDE.md → Props & Component Typing: a union in an intersection is a named type.
const NAMED_UNIONS = {
    selector: 'TSIntersectionType > TSUnionType',
    message: 'Name the union as its own type (STYLE_GUIDE.md → Props & Component Typing).',
};

// Where a type is named: in a type argument, and in a parameter of a function or of a callback in a type.
const NAMED_TYPE_PLACES =
    ':matches(TSTypeParameterInstantiation, :matches(:function, TSFunctionType, TSMethodSignature, TSCallSignatureDeclaration, TSDeclareFunction) > .params)';

// What a function type returns can stay inline.
const NOT_RETURNED = ':not(TSFunctionType > .returnType *)';

const KEY_PICKERS = '/^(Pick|Omit|OmitStrict|Extract|Exclude)$/';

// STYLE_GUIDE.md → Props & Component Typing: a type argument and a parameter take a named type.
const NAMED_TYPES = [
    {
        selector: `${NAMED_TYPE_PLACES} :matches(TSTypeLiteral, TSTupleType, TSIntersectionType, TSMappedType, TSConditionalType)${NOT_RETURNED}`,
        message: 'Name the type as its own type (STYLE_GUIDE.md → Props & Component Typing).',
    },
    {
        selector: `:not(:matches(TSTypeReference[typeName.name=${KEY_PICKERS}], TSInterfaceHeritage[expression.name=${KEY_PICKERS}])) > TSTypeParameterInstantiation > TSUnionType:has(> TSLiteralType)`,
        message: 'Name the union as its own type (STYLE_GUIDE.md → Props & Component Typing).',
    },
    {
        selector: `${NAMED_TYPE_PLACES} :not(:matches(TSTypeParameterInstantiation, TSIndexedAccessType)) > TSUnionType:has(> TSLiteralType)${NOT_RETURNED}`,
        message: 'Name the union as its own type (STYLE_GUIDE.md → Props & Component Typing).',
    },
];

// STYLE_GUIDE.md → Props & Component Typing: a component takes a `render` element, never an `as` prop.
const NO_AS_PROP = [
    {
        selector: "TSPropertySignature[key.name='as']",
        message: 'Take a render element instead of an as prop (STYLE_GUIDE.md → Props & Component Typing).',
    },
    {
        selector:
            "JSXOpeningElement:matches([name.name=/^[A-Z]/], [name.type='JSXMemberExpression']) > JSXAttribute[name.name='as']",
        message: 'Pass a render element instead of an as prop (STYLE_GUIDE.md → Props & Component Typing).',
    },
];

// STYLE_GUIDE.md → CSS Class Naming: combine class names with clsx.
const CLSX_CLASS_NAMES = {
    selector:
        "JSXAttribute[name.name='className'] > JSXExpressionContainer > :matches(TemplateLiteral, BinaryExpression[operator='+']), VariableDeclarator[id.name=/className$/i] > :matches(TemplateLiteral, BinaryExpression[operator='+'])",
    message: 'Combine class names with clsx (STYLE_GUIDE.md → CSS Class Naming).',
};

// STYLE_GUIDE.md → CSS Class Naming: no `style` attribute on an element.
const NO_STYLE_ATTRIBUTE = {
    selector: "JSXOpeningElement[name.name=/^[a-z]/] > JSXAttribute[name.name='style']",
    message: 'Write runtime styles with the Style Atom, not a style attribute (STYLE_GUIDE.md → CSS Class Naming).',
};

// STYLE_GUIDE.md → Storybook: a component's Default story is tagged '!dev'.
const DEFAULT_STORY_TAG = {
    selector:
        "Program:has(VariableDeclarator[id.name='meta'] Property[key.name='component']) ExportNamedDeclaration VariableDeclarator[id.name='Default'] > ObjectExpression:not(:has(Property[key.name='tags'] Literal[value='!dev']))",
    message: "Tag the Default story '!dev' (STYLE_GUIDE.md → Storybook).",
};

// STYLE_GUIDE.md → Props & Component Typing: props are Readonly.
const READONLY_PROPS = {
    selector:
        'FunctionDeclaration[id.name=/^[A-Z]/] > Identifier.params > TSTypeAnnotation > TSTypeReference[typeName.name=/Props$/]',
    message: 'Wrap the props type in Readonly (STYLE_GUIDE.md → Props & Component Typing).',
};

// Vitest's recommended rules for specs.
const VITEST_SPEC_RULES = {
    files: ['**/*.spec.{ts,tsx}'],
    ignores: ['**/*.jest.spec.{ts,tsx}'],
    plugins: { vitest },
    rules: vitest.configs.recommended.rules,
};

// Jest's recommended rules for specs.
const JEST_SPEC_RULES = {
    files: ['**/*.jest.spec.{ts,tsx}'],
    plugins: { jest },
    rules: jest.configs['flat/recommended'].rules,
};

const eslintConfig = defineConfig([
    ...nextVitals,
    ...nextTs,
    /*
     * STYLE_GUIDE.md: use `type` over `interface`. @typescript-eslint is
     * already registered by eslint-config-next/typescript above.
     *
     * This rule has no built-in carve-out for STYLE_GUIDE.md's own two
     * sanctioned exceptions (extending/implementing a class; intentional
     * declaration merging) — verified directly: declaration merging
     * (`declare global { interface Window {...} }`) is flagged as a
     * non-autofixable error (`type` genuinely can't merge, so there's no
     * valid fix to apply), and `eslint --fix` (run by the pre-commit hook
     * via lint-staged) will silently rewrite an interface used with
     * `implements` to `type` without asking, even though STYLE_GUIDE.md
     * explicitly allows keeping it as `interface` there. For either
     * sanctioned exception, add `// eslint-disable-next-line
     * @typescript-eslint/consistent-type-definitions` on the interface —
     * confirmed this suppresses the error correctly.
     */
    { rules: { '@typescript-eslint/consistent-type-definitions': ['error', 'type'] } },
    /*
     * STYLE_GUIDE.md: a true boolean prop is written as its name alone. The
     * react plugin is already registered by eslint-config-next above.
     */
    { rules: { 'react/jsx-boolean-value': ['error', 'never'] } },
    // STYLE_GUIDE.md → Exporting: named exports, a default export only where a framework or tool requires one.
    {
        ignores: ['app/**', '**/*.stories.tsx', '*.config.{js,mjs,ts}', 'jest.environment.ts', '.storybook/*.{ts,tsx}'],
        rules: {
            'no-restricted-exports': [
                'error',
                {
                    restrictDefaultExports: {
                        direct: true,
                        named: true,
                        defaultFrom: true,
                        namedFrom: true,
                        namespaceFrom: true,
                    },
                },
            ],
        },
    },
    // STYLE_GUIDE.md → Avoid Using nested if and else: guard clauses, no else after a return.
    { rules: { 'no-else-return': ['error', { allowElseIf: false }], 'no-lonely-if': 'error' } },
    // STYLE_GUIDE.md → Self-Closing Elements.
    { rules: { 'react/self-closing-comp': 'error' } },
    // STYLE_GUIDE.md → Multi-line Comments: a comment of more than one line is a block, not a run of `//` lines.
    { rules: { 'multiline-comment-style': ['error', 'starred-block'] } },
    // STYLE_GUIDE.md → Props & Component Typing: a prop destructured next to `...rest` keeps it off the element.
    { rules: { '@typescript-eslint/no-unused-vars': ['warn', { ignoreRestSiblings: true }] } },
    /*
     * STYLE_GUIDE.md: one component per file, so every component has its own
     * directory and spec. Specs and stories may hold the helpers they render with.
     */
    {
        files: ['**/*.tsx'],
        ignores: ['**/*.spec.tsx', '**/*.stories.tsx'],
        rules: { 'react/no-multi-comp': 'error' },
    },
    // eslint-config-next registers the jsx-a11y plugin itself, but only turns
    /*
     * on 6 of its rules (mostly as warnings) — verified via `eslint
     * --print-config`. The plugin's own recommended set covers 34 rules, most
     * as errors, so only spread its `rules` here (not the full config object:
     * flat config rejects a second registration of the same plugin name).
     */
    { rules: jsxA11y.flatConfigs.recommended.rules },
    /*
     * The Table's stacked layout lays its elements out with CSS grid, and some browsers then drop
     * their table roles. So the Table sets those roles itself, though they look redundant.
     */
    {
        files: ['components/atoms/table/**/*.tsx'],
        rules: {
            'jsx-a11y/no-redundant-roles': ['error', { thead: ['rowgroup'], tbody: ['rowgroup'], tfoot: ['rowgroup'] }],
            'jsx-a11y/no-interactive-element-to-noninteractive-role': ['error', { td: ['cell'] }],
        },
    },
    // Flat config replaces a rule's options per file: the stories and spec blocks re-add REST_PROPS_LAST, DESTRUCTURE_IN_BODY, NAMED_UNIONS, NAMED_TYPES, NO_AS_PROP, CLSX_CLASS_NAMES and READONLY_PROPS, and the stories block NO_STYLE_ATTRIBUTE too.
    {
        files: ['**/*.{js,mjs,ts,tsx}'],
        rules: {
            'no-restricted-syntax': [
                'error',
                REST_PROPS_LAST,
                DESTRUCTURE_IN_BODY,
                NAMED_UNIONS,
                ...NAMED_TYPES,
                ...NO_AS_PROP,
                CLSX_CLASS_NAMES,
                READONLY_PROPS,
                NO_STYLE_ATTRIBUTE,
            ],
        },
    },
    {
        files: ['**/*.stories.tsx'],
        rules: {
            'no-restricted-syntax': [
                'error',
                REST_PROPS_LAST,
                DESTRUCTURE_IN_BODY,
                NAMED_UNIONS,
                ...NAMED_TYPES,
                ...NO_AS_PROP,
                CLSX_CLASS_NAMES,
                READONLY_PROPS,
                NO_STYLE_ATTRIBUTE,
                DEFAULT_STORY_TAG,
            ],
        },
    },
    // STYLE_GUIDE.md → Naming: PascalCase types and components, camelCase functions, UPPER_CASE configuration.
    {
        files: ['**/*.{ts,tsx}'],
        rules: {
            '@typescript-eslint/naming-convention': [
                'error',
                { selector: 'typeLike', format: ['PascalCase'] },
                { selector: 'function', format: ['camelCase', 'PascalCase'] },
                { selector: 'variable', format: ['camelCase', 'PascalCase', 'UPPER_CASE'] },
            ],
        },
    },
    // STYLE_GUIDE.md → Project Conventions: kebab-case directories and files, PascalCase component files, no barrel files.
    {
        files: ['**/*.{js,mjs,ts,tsx}'],
        plugins: { 'check-file': checkFile },
        rules: {
            'check-file/folder-naming-convention': [
                'error',
                {
                    'app/**/': 'NEXT_JS_APP_ROUTER_CASE',
                    '.storybook/**/': '?(.)+([a-z0-9])*(-+([a-z0-9]))',
                    '{components,consts,data,dictionary,features,hooks,providers,services,styles,types,utils}/**/':
                        'KEBAB_CASE',
                },
            ],
            'check-file/filename-naming-convention': [
                'error',
                { '**/*.{js,mjs,ts,tsx}': 'KEBAB_CASE' },
                { ignoreMiddleExtensions: true },
            ],
            'check-file/filename-blocklist': ['error', { '**/index.{js,mjs,ts,tsx}': '*.{js,mjs,ts,tsx}' }],
        },
    },
    {
        files: ['**/components/**/*.tsx', '**/providers/**/*.tsx'],
        rules: {
            'check-file/filename-naming-convention': [
                'error',
                { '**/*.tsx': 'PASCAL_CASE' },
                { ignoreMiddleExtensions: true },
            ],
        },
    },
    reactYouMightNotNeedAnEffect.configs.recommended,
    VITEST_SPEC_RULES,
    JEST_SPEC_RULES,
    {
        files: ['**/*.spec.{ts,tsx}'],
        rules: {
            /**
             * STYLE_GUIDE.md → Testing: query into a variable, never inline
             * (a screen query passed straight into expect, toBe, user.*, …).
             */
            'no-restricted-syntax': [
                'error',
                REST_PROPS_LAST,
                DESTRUCTURE_IN_BODY,
                NAMED_UNIONS,
                ...NAMED_TYPES,
                ...NO_AS_PROP,
                CLSX_CLASS_NAMES,
                READONLY_PROPS,
                {
                    selector: "CallExpression > CallExpression.arguments[callee.object.name='screen']",
                    message: 'Store the query in a const first (STYLE_GUIDE.md → Testing).',
                },
                {
                    selector:
                        "CallExpression > AwaitExpression.arguments > CallExpression[callee.object.name='screen']",
                    message: 'Store the query in a const first (STYLE_GUIDE.md → Testing).',
                },
            ],
            // STYLE_GUIDE.md → Testing: interact through userEvent.
            'no-restricted-imports': [
                'error',
                {
                    paths: [
                        {
                            name: '@testing-library/react',
                            importNames: ['fireEvent'],
                            message: 'Use userEvent from @testing-library/user-event (STYLE_GUIDE.md → Testing).',
                        },
                    ],
                },
            ],
        },
    },
    /*
     * Must stay last: turns off stylistic rules that would otherwise conflict
     * with Prettier's formatting.
     */
    prettier,
    // Override default ignores of eslint-config-next.
    globalIgnores([
        // Default ignores of eslint-config-next:
        '.next/**',
        'out/**',
        'build/**',
        'next-env.d.ts',
        // Generated by `vitest run --coverage`:
        'coverage/**',
    ]),
]);

export default eslintConfig;
