/** @jest-environment node */
// Generated from stylelint.config.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import stylelint from 'stylelint';
import { describe, expect, it } from '@jest/globals';
import stylelintConfig from './stylelint.config.mjs';

type FindNestingWarningsOptions = {
    file: string;
    scss: string;
};

/**
 * Lints a snippet as if it were the given file, so the per-tier overrides
 * pick the budget for that path.
 */
async function findNestingWarnings(options: FindNestingWarningsOptions) {
    const { file, scss } = options;
    const { results } = await stylelint.lint({ code: scss, codeFilename: file, config: stylelintConfig });

    return results[0].warnings.filter(warning => warning.rule === 'max-nesting-depth');
}

const ATOM_FILE = 'components/atoms/button/Button.module.scss';
const MOLECULE_FILE = 'components/molecules/my-molecule/MyMolecule.module.scss';

describe('max-nesting-depth', () => {
    it.each([
        '&:hover',
        '&:focus-visible',
        '&:not(:disabled)',
        '&:hover:not([disabled])',
        '&:hover:not(:disabled, [data-popup-open])',
        '&:focus, &:focus-visible',
    ])('lets an Atom nest a user state: %s', async state => {
        const scss = `.button { ${state} { color: red; } }`;

        expect(await findNestingWarnings({ file: ATOM_FILE, scss })).toEqual([]);
    });

    it.each([
        ['a modifier class', '&.small'],
        ['an attribute', '&[data-invalid]'],
        ['a pseudo-element', '&::placeholder'],
        ['a child selector', '.icon'],
        ['a child under a state', '&:hover .icon'],
        ['a child via :has()', '&:has(.icon)'],
        ['a modifier via :not()', '&:not(.small)'],
        ['a selector via :is()', '&:is(.primary)'],
        ['a structural pseudo-class', '&:nth-child(2)'],
        ['a list mixing a state and a modifier', '&:hover, &.small'],
    ])('still counts %s as nesting in an Atom', async (_, selector) => {
        const scss = `.button { ${selector} { color: red; } }`;

        expect(await findNestingWarnings({ file: ATOM_FILE, scss })).toHaveLength(1);
    });

    it('counts a modifier nested under a state', async () => {
        const scss = '.button { &:hover { &.small { color: red; } } }';

        expect(await findNestingWarnings({ file: ATOM_FILE, scss })).toHaveLength(1);
    });

    it("keeps the higher tiers' budget on top of the state exception", async () => {
        const scss = '.card { &.featured { &:hover { color: red; } } }';

        expect(await findNestingWarnings({ file: MOLECULE_FILE, scss })).toEqual([]);
    });
});

type FindFontSizeWarningsOptions = {
    file: string;
    scss: string;
};

async function findFontSizeWarnings(options: FindFontSizeWarningsOptions) {
    const { file, scss } = options;
    const { results } = await stylelint.lint({ code: scss, codeFilename: file, config: stylelintConfig });

    return results[0].warnings.filter(warning => warning.rule === 'declaration-property-value-allowed-list');
}

/*
 * The type scale's smallest step is the smallest text allowed (STYLE_GUIDE.md →
 * Styling Foundation), so a font size can only come from the scale.
 */
describe('font sizes', () => {
    it.each(['var(--font-size-body)', 'var(--font-size-body-sm)', 'inherit'])('allows %s', async fontSize => {
        const scss = `.label { font-size: ${fontSize}; }`;

        expect(await findFontSizeWarnings({ file: ATOM_FILE, scss })).toEqual([]);
    });

    it.each(['12px', '0.75rem', '0.8em', 'small', 'calc(var(--font-size-body) * 0.8)'])(
        'rejects %s',
        async fontSize => {
            const scss = `.label { font-size: ${fontSize}; }`;

            expect(await findFontSizeWarnings({ file: ATOM_FILE, scss })).toHaveLength(1);
        },
    );

    it('rejects a hard-coded size outside the component tiers too', async () => {
        const scss = `.page { font-size: 12px; }`;

        expect(await findFontSizeWarnings({ file: 'styles/_my-shared-styles.scss', scss })).toHaveLength(1);
    });
});
