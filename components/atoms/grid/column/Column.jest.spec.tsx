// Generated from Column.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { createRef, type ComponentProps } from 'react';
import { runAxe } from '@/utils/run-axe';
import { Column } from './Column';
import css from './Column.module.scss';

type ColumnProps = ComponentProps<typeof Column>;

const BREAKPOINTS = [
    { name: 'base', suffix: '', prefix: '' },
    { name: 'phablet', suffix: 'Phablet', prefix: 'phablet-' },
    { name: 'tablet', suffix: 'Tablet', prefix: 'tablet-' },
    { name: 'laptop', suffix: 'Laptop', prefix: 'laptop-' },
    { name: 'desktop', suffix: 'Desktop', prefix: 'desktop-' },
] as const;

function renderColumn(props: ColumnProps) {
    render(<Column {...props}>Content</Column>);

    return screen.getByText('Content');
}

// The same modifier at every other breakpoint, e.g. phablet-offset-3 when tablet is set.
function otherBreakpointClasses(prefix: string, modifier: string) {
    return BREAKPOINTS.filter(breakpoint => breakpoint.prefix !== prefix).map(
        breakpoint => css[`${breakpoint.prefix}${modifier}`],
    );
}

describe('Column', () => {
    it('spans all 12 columns by default', () => {
        const column = renderColumn({});

        expect(column).toHaveClass(css.column, css['span-12']);
    });

    describe.each(BREAKPOINTS)('at $name', ({ suffix, prefix }) => {
        it('spans the given columns', () => {
            const column = renderColumn({ [`span${suffix}`]: 8 });

            expect(column).toHaveClass(css[`${prefix}span-8`]);
            otherBreakpointClasses(prefix, 'span-8').forEach(other => expect(column).not.toHaveClass(other));
        });

        it('is as wide as its content with an auto span', () => {
            const column = renderColumn({ [`span${suffix}`]: 'auto' });

            expect(column).toHaveClass(css[`${prefix}span-auto`]);
            otherBreakpointClasses(prefix, 'span-auto').forEach(other => expect(column).not.toHaveClass(other));
        });

        it('starts after the given offset', () => {
            const column = renderColumn({ [`offset${suffix}`]: 3 });

            expect(column).toHaveClass(css[`${prefix}offset-3`]);
            otherBreakpointClasses(prefix, 'offset-3').forEach(other => expect(column).not.toHaveClass(other));
        });

        it('adds the reset class for an offset of 0', () => {
            const column = renderColumn({ [`offset${suffix}`]: 0 });

            expect(column).toHaveClass(css[`${prefix}offset-0`]);
            otherBreakpointClasses(prefix, 'offset-0').forEach(other => expect(column).not.toHaveClass(other));
        });
    });

    it('replaces the default span when given one', () => {
        const column = renderColumn({ span: 8 });

        expect(column).not.toHaveClass(css['span-12']);
    });

    it('adds no offset for a breakpoint it was not given', () => {
        const column = renderColumn({});

        BREAKPOINTS.forEach(({ prefix }) => expect(column).not.toHaveClass(css[`${prefix}offset-0`]));
    });

    it('spans and offsets at the same breakpoint', () => {
        const column = renderColumn({ spanDesktop: 6, offsetDesktop: 3 });

        expect(column).toHaveClass(css['desktop-span-6'], css['desktop-offset-3']);
    });

    it('renders the render element', () => {
        render(
            <ul>
                <Column render={<li />}>Content</Column>
            </ul>,
        );

        const column = screen.getByRole('listitem');

        expect(column).toHaveClass(css.column);
    });

    it('passes its own props on to the element', () => {
        const column = renderColumn({ id: 'intro', 'aria-label': 'Intro', className: 'extra' });

        expect(column).toHaveAttribute('id', 'intro');
        expect(column).toHaveAttribute('aria-label', 'Intro');
        expect(column).toHaveClass(css.column, 'extra');
    });

    it("merges its class names with the render element's", () => {
        render(
            <Column render={<article className="rendered" />} className="own">
                Content
            </Column>,
        );

        const column = screen.getByRole('article');

        expect(column).toHaveClass(css.column, 'own', 'rendered');
    });

    it("keeps its ref and the render element's", () => {
        const ownRef = createRef<HTMLDivElement>();
        const renderedRef = createRef<HTMLElement>();

        render(
            <Column render={<article ref={renderedRef} />} ref={ownRef}>
                Content
            </Column>,
        );

        const column = screen.getByRole('article');

        expect(ownRef.current).toBe(column);
        expect(renderedRef.current).toBe(column);
    });

    it('has no accessibility violations', async () => {
        render(<Column>Content</Column>);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
