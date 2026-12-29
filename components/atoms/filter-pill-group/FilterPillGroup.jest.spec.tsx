// Generated from FilterPillGroup.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { runAxe } from '@/utils/run-axe';
import { FilterPill } from '@/components/atoms/filter-pill/FilterPill';
import { FilterPillGroup } from './FilterPillGroup';
import css from './FilterPillGroup.module.scss';

const LABEL = 'Filters';
const FIRST = 'Indoor';
const SECOND = 'Outdoor';

describe('FilterPillGroup', () => {
    it('is a group named by its label', () => {
        render(
            <FilterPillGroup label={LABEL}>
                <FilterPill value="indoor">{FIRST}</FilterPill>
            </FilterPillGroup>,
        );

        const group = screen.queryByRole('group', { name: LABEL });

        expect(group).toBeInTheDocument();
    });

    it('keeps several FilterPills pressed at once', async () => {
        const user = userEvent.setup();
        render(
            <FilterPillGroup label={LABEL}>
                <FilterPill value="indoor">{FIRST}</FilterPill>
                <FilterPill value="outdoor">{SECOND}</FilterPill>
            </FilterPillGroup>,
        );

        const first = screen.getByRole('button', { name: FIRST });
        const second = screen.getByRole('button', { name: SECOND });
        await user.click(first);
        await user.click(second);

        expect(first).toHaveAttribute('aria-pressed', 'true');
    });

    it('names its FilterPills’ counts with its countLabel', () => {
        render(
            <FilterPillGroup label={LABEL} countLabel={({ count }) => `${count} items`}>
                <FilterPill value="indoor" count={3}>
                    {FIRST}
                </FilterPill>
            </FilterPillGroup>,
        );

        const filterPill = screen.queryByRole('button', { name: `${FIRST}, 3 items` });

        expect(filterPill).toBeInTheDocument();
    });

    it('lets a FilterPill’s own countLabel win over its countLabel', () => {
        render(
            <FilterPillGroup label={LABEL} countLabel={({ count }) => `${count} items`}>
                <FilterPill value="indoor" count={3} countLabel={({ count }) => `${count} products`}>
                    {FIRST}
                </FilterPill>
            </FilterPillGroup>,
        );

        const filterPill = screen.queryByRole('button', { name: `${FIRST}, 3 products` });

        expect(filterPill).toBeInTheDocument();
    });

    it('adds its className to the group', () => {
        render(
            <FilterPillGroup label={LABEL} className="custom-filter-pill-group">
                <FilterPill value="indoor">{FIRST}</FilterPill>
            </FilterPillGroup>,
        );

        const group = screen.getByRole('group', { name: LABEL });

        expect(group).toHaveClass(css['filter-pill-group'], 'custom-filter-pill-group');
    });

    it('has no accessibility violations', async () => {
        render(
            <FilterPillGroup label={LABEL} defaultValue={['indoor']}>
                <FilterPill value="indoor">{FIRST}</FilterPill>
                <FilterPill value="outdoor" disabled>
                    {SECOND}
                </FilterPill>
            </FilterPillGroup>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
