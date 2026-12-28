// Generated from RadioMarker.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { runAxe } from '@/utils/run-axe';
import { RadioMarker } from './RadioMarker';
import css from './RadioMarker.module.scss';

const OPTION = 'Gift wrap';

describe('RadioMarker', () => {
    it('renders a circle with a dot', () => {
        render(
            <section aria-label={OPTION}>
                <RadioMarker />
            </section>,
        );

        const option = screen.getByRole('region', { name: OPTION });
        const marker = option.firstElementChild;
        const dot = marker?.firstElementChild;

        expect(marker).toHaveClass(css.marker);
        expect(dot).toHaveClass(css.dot);
    });

    it('passes its props on to the element', () => {
        render(
            <section aria-label={OPTION}>
                <RadioMarker id="gift-wrap" className="extra" data-checked />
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
                <RadioMarker />
            </section>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
