import stylelint from 'stylelint';

/**
 * Per-tier CSS selector nesting-depth budget (CONTEXT.md's Design System
 * vocabulary / STYLE_GUIDE.md's CSS Selector Nesting Depth section). These
 * are maximums — always prefer less nesting than the budget allows.
 *
 * ignoreAtRules excludes Sass control-flow/mixin at-rules (notably
 * @include, used for the project's responsive-breakpoint pattern, see
 * styles/_breakpoints.scss) from counting as a nesting level — the budget
 * is about nested *selectors*, not about whether a rule is wrapped in a
 * breakpoint mixin.
 */
const ignoreAtRules = ['media', 'supports', 'include', 'mixin', 'if', 'else', 'each', 'for', 'while', 'keyframes'];

/**
 * User states nest for free (STYLE_GUIDE.md → CSS Selector Nesting Depth).
 * stylelint matches `ignorePseudoClasses` against what follows `&:` in each
 * nested selector, so this pattern only accepts a chain of the states below
 * (plus `:not()` of states or attributes, e.g. `:not(:disabled, [data-open])`).
 * Anything else, like `&:hover .icon`, `&:has()` or `&:not(.small)`, counts.
 * stylelint's own `ignore: ['pseudo-classes']` is too loose: it frees every
 * selector starting with `&:`, descendants included.
 */
const STATES = [
    'hover',
    'focus',
    'focus-visible',
    'focus-within',
    'active',
    'visited',
    'disabled',
    'enabled',
    'checked',
    'indeterminate',
    'required',
    'optional',
    'valid',
    'invalid',
    'user-valid',
    'user-invalid',
    'read-only',
    'read-write',
    'placeholder-shown',
    'autofill',
    'open',
    'target',
];
const state = `(?:${STATES.join('|')})`;
const notArgument = `(?::${state}|\\[[^\\]]+\\])`;
const stateToken = `(?:${state}|not\\(${notArgument}(?:,\\s*${notArgument})*\\))`;
const stateChain = new RegExp(`^${stateToken}(?::${stateToken})*$`);

const nestingOptions = { ignoreAtRules, ignorePseudoClasses: [stateChain] };

// STYLE_GUIDE.md → CSS Cascade Layers: a tier's stylesheet puts all its CSS in that tier's layer.
const TIER_LAYER = 'project/tier-layer';
const tierLayerMessages = stylelint.utils.ruleMessages(TIER_LAYER, {
    outside: layer => `Move this into \`@layer ${layer} { … }\` (STYLE_GUIDE.md → CSS Cascade Layers).`,
});

const tierLayer = stylelint.createPlugin(TIER_LAYER, layer => (root, result) => {
    if (!layer) return;

    root.each(node => {
        const isComment = node.type === 'comment';
        const isModuleRule = node.type === 'atrule' && ['use', 'forward'].includes(node.name);
        // A mixin outputs nothing itself: its CSS lands in the layer of the `@include`.
        const isMixin = node.type === 'atrule' && node.name === 'mixin';
        // Nor does a Sass variable: its value lands where it's used.
        const isSassVariable = node.type === 'decl' && node.prop.startsWith('$');
        const isTierLayer = node.type === 'atrule' && node.name === 'layer' && node.params === layer && !!node.nodes;

        if (isComment || isModuleRule || isMixin || isSassVariable || isTierLayer) return;

        stylelint.utils.report({ ruleName: TIER_LAYER, result, node, message: tierLayerMessages.outside(layer) });
    });
});

const stylelintConfig = {
    customSyntax: 'postcss-scss',
    plugins: ['stylelint-scss', tierLayer],
    rules: {
        /**
         * A font size comes from the type scale (or is inherited), never a
         * literal: the scale's smallest step is the smallest text the site
         * shows (STYLE_GUIDE.md → Styling Foundation).
         */
        'declaration-property-value-allowed-list': {
            'font-size': [/^var\(--font-size-[a-z0-9-]+\)$/, 'inherit'],
        },
        // STYLE_GUIDE.md → CSS Class Naming: kebab-case.
        'selector-class-pattern': '^[a-z][a-z0-9]*(-[a-z0-9]+)*$',
        // STYLE_GUIDE.md → Avoid CSS Element Selectors: classes only, `.slot > *` for content passed in as a prop.
        'selector-max-type': 0,
        'selector-max-universal': [0, { ignoreAfterCombinators: ['>'] }],
    },
    /**
     * The nesting-depth budget only applies to the five component-library
     * tiers below. Foundational files (e.g. styles/_breakpoints.scss) aren't
     * part of that hierarchy.
     */
    overrides: [
        {
            /**
             * styles/_button.scss holds the classes Button and Link both emit,
             * so it's Atom styles and gets the Atom budget.
             */
            files: ['components/atoms/**/*.scss', 'styles/_button.scss'],
            rules: { 'max-nesting-depth': [0, nestingOptions], [TIER_LAYER]: 'atoms' },
        },
        {
            files: ['components/molecules/**/*.scss'],
            rules: { 'max-nesting-depth': [1, nestingOptions], [TIER_LAYER]: 'molecules' },
        },
        {
            files: ['features/*/components/**/*.scss'],
            rules: { 'max-nesting-depth': [2, nestingOptions], [TIER_LAYER]: 'organisms' },
        },
        {
            files: ['app/**/layout.module.scss'],
            rules: { 'max-nesting-depth': [3, nestingOptions], [TIER_LAYER]: 'templates' },
        },
        {
            files: ['app/**/page.module.scss'],
            rules: { 'max-nesting-depth': [4, nestingOptions], [TIER_LAYER]: 'pages' },
        },
    ],
};

export default stylelintConfig;
