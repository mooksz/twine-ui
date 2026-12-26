// Generated from FilterPill.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { runAxe } from '@/utils/run-axe';
import pillCss from '@/components/atoms/pill/Pill.module.scss';
import { dictionary } from '@/dictionary/dictionary';
import { FilterPill } from './FilterPill';
import css from './FilterPill.module.scss';

const LABEL = 'Outdoor';

describe('FilterPill', () => {
    it('includes the count text in its accessible name', () => {
        render(<FilterPill count={3}>{LABEL}</FilterPill>);

        const filterPill = screen.queryByRole('button', {
            name: `${LABEL}, ${dictionary('filterPill.results', { count: 3 })}`,
        });

        expect(filterPill).toBeInTheDocument();
    });

    it('names a count of one in the singular', () => {
        render(<FilterPill count={1}>{LABEL}</FilterPill>);

        const filterPill = screen.queryByRole('button', {
            name: `${LABEL}, ${dictionary('filterPill.result', { count: 1 })}`,
        });

        expect(filterPill).toBeInTheDocument();
    });

    it('names its count with a countLabel string', () => {
        render(
            <FilterPill count={3} countLabel="3 items">
                {LABEL}
            </FilterPill>,
        );

        const filterPill = screen.queryByRole('button', { name: `${LABEL}, 3 items` });

        expect(filterPill).toBeInTheDocument();
    });

    it('names its count with a countLabel function', () => {
        render(
            <FilterPill count={3} countLabel={count => `${count} items`}>
                {LABEL}
            </FilterPill>,
        );

        const filterPill = screen.queryByRole('button', { name: `${LABEL}, 3 items` });

        expect(filterPill).toBeInTheDocument();
    });

    it('is named by its label alone without a count', () => {
        render(<FilterPill>{LABEL}</FilterPill>);

        const filterPill = screen.queryByRole('button', { name: LABEL });

        expect(filterPill).toBeInTheDocument();
    });

    it('shows the count hidden from screen readers', () => {
        render(<FilterPill count={3}>{LABEL}</FilterPill>);

        const count = screen.getByText('3');

        expect(count).toHaveAttribute('aria-hidden', 'true');
    });

    it('renders a Pill', () => {
        render(<FilterPill>{LABEL}</FilterPill>);

        const filterPill = screen.getByRole('button', { name: LABEL });

        expect(filterPill).toHaveClass(pillCss.pill);
    });

    it('adds its className to the button', () => {
        render(<FilterPill className="custom-filter-pill">{LABEL}</FilterPill>);

        const filterPill = screen.getByRole('button', { name: LABEL });

        expect(filterPill).toHaveClass(css['filter-pill'], 'custom-filter-pill');
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <FilterPill count={3}>{LABEL}</FilterPill>
                <FilterPill disabled>{LABEL}</FilterPill>
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
