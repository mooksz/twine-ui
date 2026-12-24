// Generated from FormFieldColumn.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { runAxe } from '@/utils/run-axe';
import { FormFieldColumn } from './FormFieldColumn';
import css from './FormFieldColumn.module.scss';

type FormFieldColumnProps = ComponentProps<typeof FormFieldColumn>;

const BREAKPOINTS = [
    { name: 'base', suffix: '', prefix: '' },
    { name: 'phablet', suffix: 'Phablet', prefix: 'phablet-' },
    { name: 'tablet', suffix: 'Tablet', prefix: 'tablet-' },
    { name: 'laptop', suffix: 'Laptop', prefix: 'laptop-' },
    { name: 'desktop', suffix: 'Desktop', prefix: 'desktop-' },
] as const;

function renderFormFieldColumn(props: FormFieldColumnProps) {
    render(<FormFieldColumn {...props}>Content</FormFieldColumn>);

    return screen.getByText('Content');
}

// The same span at every other breakpoint, e.g. phablet-span-8 when tablet is set.
function otherBreakpointClasses(prefix: string, modifier: string) {
    return BREAKPOINTS.filter(breakpoint => breakpoint.prefix !== prefix).map(
        breakpoint => css[`${breakpoint.prefix}${modifier}`],
    );
}

describe('FormFieldColumn', () => {
    it('spans all 12 columns by default', () => {
        const formFieldColumn = renderFormFieldColumn({});

        expect(formFieldColumn).toHaveClass(css['form-field-column'], css['span-12']);
    });

    describe.each(BREAKPOINTS)('at $name', ({ suffix, prefix }) => {
        it('spans the given columns', () => {
            const formFieldColumn = renderFormFieldColumn({ [`span${suffix}`]: 8 });

            expect(formFieldColumn).toHaveClass(css[`${prefix}span-8`]);
            otherBreakpointClasses(prefix, 'span-8').forEach(other => expect(formFieldColumn).not.toHaveClass(other));
        });
    });

    it('replaces the default span when given one', () => {
        const formFieldColumn = renderFormFieldColumn({ span: 8 });

        expect(formFieldColumn).not.toHaveClass(css['span-12']);
    });

    it('passes its own props on to the element', () => {
        const formFieldColumn = renderFormFieldColumn({ id: 'contact', 'aria-label': 'Contact', className: 'extra' });

        expect(formFieldColumn).toHaveAttribute('id', 'contact');
        expect(formFieldColumn).toHaveAttribute('aria-label', 'Contact');
        expect(formFieldColumn).toHaveClass(css['form-field-column'], 'extra');
    });

    it('has no accessibility violations', async () => {
        render(<FormFieldColumn>Content</FormFieldColumn>);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
