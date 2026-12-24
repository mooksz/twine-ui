// Generated from IconChip.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { Truck } from 'lucide-react';
import { runAxe } from '@/utils/run-axe';
import { IconChip } from './IconChip';
import css from './IconChip.module.scss';

const FEATURE = 'Free delivery';

describe('IconChip', () => {
    it('renders the icon, hidden from screen readers', () => {
        render(
            <section aria-label={FEATURE}>
                <IconChip icon={Truck} />
            </section>,
        );

        const feature = screen.getByRole('region', { name: FEATURE });
        const iconChip = feature.firstElementChild;
        const icon = iconChip?.firstElementChild;

        expect(icon).toHaveClass('lucide-truck');
        expect(icon).toHaveAttribute('aria-hidden', 'true');
    });

    it('passes its props on to the element', () => {
        render(
            <section aria-label={FEATURE}>
                <IconChip icon={Truck} id="delivery" className="extra" />
            </section>,
        );

        const feature = screen.getByRole('region', { name: FEATURE });
        const iconChip = feature.firstElementChild;

        expect(iconChip).toHaveAttribute('id', 'delivery');
        expect(iconChip).toHaveClass(css['icon-chip'], 'extra');
    });

    it('has no accessibility violations', async () => {
        render(
            <section aria-label={FEATURE}>
                <IconChip icon={Truck} />
            </section>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
