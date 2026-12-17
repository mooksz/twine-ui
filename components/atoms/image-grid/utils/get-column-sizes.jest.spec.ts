// Generated from get-column-sizes.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import path from 'node:path';
import { compileString } from 'sass';
import { describe, expect, it } from '@jest/globals';
import { getColumnSizes } from './get-column-sizes';

function getSassBreakpoints() {
    const { css } = compileString(
        `@use 'breakpoints' as bp;
        :root {
            --phablet: #{bp.$breakpoint-phablet};
            --tablet: #{bp.$breakpoint-tablet};
            --laptop: #{bp.$breakpoint-laptop};
            --desktop: #{bp.$breakpoint-desktop};
        }`,
        { loadPaths: [path.resolve(import.meta.dirname, '../../../../styles')] },
    );

    return Object.fromEntries([...css.matchAll(/--(\w+): (\w+);/g)].map(([, name, value]) => [name, value]));
}

describe('getColumnSizes', () => {
    it('sizes one, two and three columns, capped at a third of a full Container', () => {
        expect(
            getColumnSizes({ columns: 1, columnsPhablet: 1, columnsTablet: 2, columnsLaptop: 3, columnsDesktop: 3 }),
        ).toBe('(min-width: 1120px) 22rem, (min-width: 992px) 33vw, (min-width: 768px) 50vw, 100vw');
    });

    it('caps four columns from Desktop at a quarter of a full Container', () => {
        expect(
            getColumnSizes({ columns: 1, columnsPhablet: 1, columnsTablet: 2, columnsLaptop: 3, columnsDesktop: 4 }),
        ).toBe(
            '(min-width: 1200px) 16.25rem, (min-width: 1120px) 22rem, (min-width: 992px) 33vw, (min-width: 768px) 50vw, 100vw',
        );
    });

    it('sizes a column from Phablet up', () => {
        expect(
            getColumnSizes({ columns: 1, columnsPhablet: 2, columnsTablet: 2, columnsLaptop: 2, columnsDesktop: 2 }),
        ).toBe('(min-width: 1120px) 33.5rem, (min-width: 576px) 50vw, 100vw');
    });

    it('keeps one full-width column on every screen', () => {
        expect(
            getColumnSizes({ columns: 1, columnsPhablet: 1, columnsTablet: 1, columnsLaptop: 1, columnsDesktop: 1 }),
        ).toBe('(min-width: 1120px) 68rem, 100vw');
    });

    it('sizes the images from the breakpoints of the stylesheets', () => {
        const breakpoints = getSassBreakpoints();

        const sizes = getColumnSizes({
            columns: 1,
            columnsPhablet: 2,
            columnsTablet: 3,
            columnsLaptop: 4,
            columnsDesktop: 3,
        });

        expect(sizes).toContain(`(min-width: ${breakpoints.phablet}) 50vw`);
        expect(sizes).toContain(`(min-width: ${breakpoints.tablet}) 33vw`);
        expect(sizes).toContain(`(min-width: ${breakpoints.laptop}) 25vw`);
        expect(sizes).toContain(`(min-width: ${breakpoints.desktop}) 22rem`);
    });
});
