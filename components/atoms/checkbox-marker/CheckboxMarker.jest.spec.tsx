// Generated from CheckboxMarker.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { runAxe } from '@/utils/run-axe';
import { CheckboxMarker } from './CheckboxMarker';
import css from './CheckboxMarker.module.scss';

const OPTION = 'Gift wrap';

describe('CheckboxMarker', () => {
    it('renders the check icon, hidden from screen readers', () => {
        render(
            <section aria-label={OPTION}>
                <CheckboxMarker />
            </section>,
        );

        const option = screen.getByRole('region', { name: OPTION });
        const marker = option.firstElementChild;
        const checkIcon = marker?.firstElementChild;

        expect(checkIcon).toHaveClass('lucide-check');
        expect(checkIcon).toHaveAttribute('aria-hidden', 'true');
    });

    it('renders the dash icon for the indeterminate state, hidden from screen readers', () => {
        render(
            <section aria-label={OPTION}>
                <CheckboxMarker data-indeterminate />
            </section>,
        );

        const option = screen.getByRole('region', { name: OPTION });
        const marker = option.firstElementChild;
        const dashIcon = marker?.lastElementChild;

        expect(dashIcon).toHaveClass(css['dash-icon']);
        expect(dashIcon).toHaveAttribute('aria-hidden', 'true');
    });

    it('is medium by default', () => {
        render(
            <section aria-label={OPTION}>
                <CheckboxMarker />
            </section>,
        );

        const option = screen.getByRole('region', { name: OPTION });
        const marker = option.firstElementChild;

        expect(marker).toHaveClass(css['size-md']);
        expect(marker).not.toHaveClass(css['size-sm']);
    });

    it('sets its size class from size', () => {
        render(
            <section aria-label={OPTION}>
                <CheckboxMarker size="sm" />
            </section>,
        );

        const option = screen.getByRole('region', { name: OPTION });
        const marker = option.firstElementChild;

        expect(marker).toHaveClass(css['size-sm']);
        expect(marker).not.toHaveClass(css['size-md']);
    });

    it('passes its props on to the element', () => {
        render(
            <section aria-label={OPTION}>
                <CheckboxMarker id="gift-wrap" className="extra" data-checked />
            </section>,
        );

        const option = screen.getByRole('region', { name: OPTION });
        const marker = option.firstElementChild;

        expect(marker).toHaveAttribute('id', 'gift-wrap');
        expect(marker).toHaveAttribute('data-checked');
        expect(marker).toHaveClass(css.marker, 'extra');
    });

    it('has no accessibility violations', async () => {
        render(
            <section aria-label={OPTION}>
                <CheckboxMarker />
            </section>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
