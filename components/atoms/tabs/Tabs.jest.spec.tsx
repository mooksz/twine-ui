// Generated from Tabs.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { runAxe } from '@/utils/run-axe';
import { Tabs } from './Tabs';

const TABS = [
    { value: 'overview', label: 'Overview', content: 'A short summary of the product.' },
    { value: 'specifications', label: 'Specifications', content: 'Size, weight and power usage.' },
    { value: 'reviews', label: 'Reviews', content: 'What customers say about it.' },
];

describe('Tabs', () => {
    it('shows the panel of the selected tab, labelled by that tab', () => {
        render(<Tabs tabs={TABS} />);

        const overviewTab = screen.getByRole('tab', { name: 'Overview' });
        const overviewPanel = screen.getByRole('tabpanel', { name: 'Overview' });

        expect(overviewTab).toHaveAttribute('aria-selected', 'true');
        expect(overviewPanel).toHaveTextContent('A short summary of the product.');
    });

    it('moves between tabs with the arrow keys', async () => {
        const user = userEvent.setup();
        render(<Tabs tabs={TABS} />);

        const overviewTab = screen.getByRole('tab', { name: 'Overview' });
        const specificationsTab = screen.getByRole('tab', { name: 'Specifications' });

        await user.tab();
        await user.keyboard('{ArrowRight}');

        expect(specificationsTab).toHaveFocus();

        await user.keyboard('{ArrowLeft}');

        expect(overviewTab).toHaveFocus();
    });

    it('shows the panel of a tab once it is selected', async () => {
        const user = userEvent.setup();
        render(<Tabs tabs={TABS} />);

        const specificationsTab = screen.getByRole('tab', { name: 'Specifications' });

        await user.click(specificationsTab);

        const specificationsPanel = screen.getByRole('tabpanel', { name: 'Specifications' });
        const overviewPanel = screen.queryByRole('tabpanel', { name: 'Overview' });

        expect(specificationsTab).toHaveAttribute('aria-selected', 'true');
        expect(specificationsPanel).toHaveTextContent('Size, weight and power usage.');
        expect(overviewPanel).not.toBeInTheDocument();
    });

    it('calls onValueChange with the value of the selected tab', async () => {
        const user = userEvent.setup();
        const onValueChange = jest.fn();
        render(<Tabs tabs={TABS} value="overview" onValueChange={onValueChange} />);

        const reviewsTab = screen.getByRole('tab', { name: 'Reviews' });

        await user.click(reviewsTab);

        expect(onValueChange).toHaveBeenCalledWith('reviews', expect.anything());
    });

    it("doesn't select a disabled tab", async () => {
        const user = userEvent.setup();
        render(<Tabs tabs={TABS.map(tab => ({ ...tab, disabled: tab.value === 'specifications' }))} />);

        const specificationsTab = screen.getByRole('tab', { name: 'Specifications' });

        await user.click(specificationsTab);

        expect(specificationsTab).toHaveAttribute('aria-disabled', 'true');
        expect(specificationsTab).toHaveAttribute('aria-selected', 'false');
    });

    it('has no accessibility violations', async () => {
        render(<Tabs tabs={TABS.map(tab => ({ ...tab, disabled: tab.value === 'specifications' }))} />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
