// Generated from Row.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { createRef, type ComponentProps } from 'react';
import { runAxe } from '@/utils/run-axe';
import { Row } from './Row';
import css from './Row.module.scss';

type RowProps = ComponentProps<typeof Row>;

const BREAKPOINTS = [
    { name: 'base', suffix: '', prefix: '' },
    { name: 'phablet', suffix: 'Phablet', prefix: 'phablet-' },
    { name: 'tablet', suffix: 'Tablet', prefix: 'tablet-' },
    { name: 'laptop', suffix: 'Laptop', prefix: 'laptop-' },
    { name: 'desktop', suffix: 'Desktop', prefix: 'desktop-' },
] as const;

// One prop at one breakpoint, e.g. wrapTablet="wrap-reverse".
function renderRow(props: RowProps) {
    render(<Row {...props}>Content</Row>);

    return screen.getByText('Content');
}

// The same modifier at every other breakpoint, e.g. phablet-wrap-wrap-reverse when tablet is set.
function otherBreakpointClasses(prefix: string, modifier: string) {
    return BREAKPOINTS.filter(breakpoint => breakpoint.prefix !== prefix).map(
        breakpoint => css[`${breakpoint.prefix}${modifier}`],
    );
}

describe('Row', () => {
    it('renders its columns in a row', () => {
        const row = renderRow({});

        expect(row).toHaveClass(css.row);
    });

    describe.each(BREAKPOINTS)('at $name', ({ suffix, prefix }) => {
        it('wraps', () => {
            const row = renderRow({ [`wrap${suffix}`]: 'wrap-reverse' });

            expect(row).toHaveClass(css[`${prefix}wrap-wrap-reverse`]);
            otherBreakpointClasses(prefix, 'wrap-wrap-reverse').forEach(other => expect(row).not.toHaveClass(other));
        });

        it('justifies its columns', () => {
            const row = renderRow({ [`justify${suffix}`]: 'between' });

            expect(row).toHaveClass(css[`${prefix}justify-between`]);
            otherBreakpointClasses(prefix, 'justify-between').forEach(other => expect(row).not.toHaveClass(other));
        });

        it('aligns its columns', () => {
            const row = renderRow({ [`align${suffix}`]: 'baseline' });

            expect(row).toHaveClass(css[`${prefix}align-baseline`]);
            otherBreakpointClasses(prefix, 'align-baseline').forEach(other => expect(row).not.toHaveClass(other));
        });

        it('reverses', () => {
            const row = renderRow({ [`reverse${suffix}`]: true });

            expect(row).toHaveClass(css[`${prefix}reverse`]);
            expect(row).not.toHaveClass(css[`${prefix}no-reverse`]);
            otherBreakpointClasses(prefix, 'reverse').forEach(other => expect(row).not.toHaveClass(other));
        });

        it('adds the no-reverse class for false', () => {
            const row = renderRow({ [`reverse${suffix}`]: false });

            expect(row).toHaveClass(css[`${prefix}no-reverse`]);
            expect(row).not.toHaveClass(css[`${prefix}reverse`]);
            otherBreakpointClasses(prefix, 'no-reverse').forEach(other => expect(row).not.toHaveClass(other));
        });
    });

    it('adds no reverse class for a breakpoint it was not given', () => {
        const row = renderRow({});

        BREAKPOINTS.forEach(({ prefix }) => {
            expect(row).not.toHaveClass(css[`${prefix}reverse`]);
            expect(row).not.toHaveClass(css[`${prefix}no-reverse`]);
        });
    });

    it("undoes a smaller breakpoint's reverse with false", () => {
        const row = renderRow({ reverse: true, reverseLaptop: false });

        expect(row).toHaveClass(css.reverse, css['laptop-no-reverse']);
        expect(row).not.toHaveClass(css['laptop-reverse']);
    });

    it('renders the render element', () => {
        const row = renderRow({ render: <ul /> });

        expect(row.tagName).toBe('UL');
        expect(row).toHaveClass(css.row);
    });

    it('passes its own props on to the element', () => {
        const row = renderRow({ id: 'features', 'aria-label': 'Features', className: 'extra' });

        expect(row).toHaveAttribute('id', 'features');
        expect(row).toHaveAttribute('aria-label', 'Features');
        expect(row).toHaveClass(css.row, 'extra');
    });

    it("merges its class names with the render element's", () => {
        render(
            <Row render={<section aria-label="Features" className="rendered" />} className="own">
                Content
            </Row>,
        );

        const row = screen.getByRole('region');

        expect(row).toHaveClass(css.row, 'own', 'rendered');
    });

    it("keeps its ref and the render element's", () => {
        const ownRef = createRef<HTMLDivElement>();
        const renderedRef = createRef<HTMLElement>();

        render(
            <Row render={<section aria-label="Features" ref={renderedRef} />} ref={ownRef}>
                Content
            </Row>,
        );

        const row = screen.getByRole('region');

        expect(ownRef.current).toBe(row);
        expect(renderedRef.current).toBe(row);
    });

    it('has no accessibility violations', async () => {
        render(<Row>Content</Row>);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
