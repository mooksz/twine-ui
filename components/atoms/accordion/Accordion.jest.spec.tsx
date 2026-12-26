// Generated from Accordion.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { runAxe } from '@/utils/run-axe';
import { Accordion } from './Accordion';

const ITEMS = [
    { value: 'shipping', title: 'How long does shipping take?', content: 'Orders arrive within three working days.' },
    { value: 'returns', title: 'Can I return an order?', content: 'You can return an order within thirty days.' },
];

describe('Accordion', () => {
    it('renders a collapsed trigger per item, named by its title', () => {
        render(<Accordion items={ITEMS} />);

        const shippingTrigger = screen.getByRole('button', { name: 'How long does shipping take?' });
        const returnsTrigger = screen.getByRole('button', { name: 'Can I return an order?' });

        expect(shippingTrigger).toHaveAttribute('aria-expanded', 'false');
        expect(returnsTrigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('opens and closes an item with the pointer', async () => {
        const user = userEvent.setup();
        render(<Accordion items={ITEMS} />);

        const shippingTrigger = screen.getByRole('button', { name: 'How long does shipping take?' });

        await user.click(shippingTrigger);

        const shippingPanel = screen.getByRole('region', { name: 'How long does shipping take?' });

        expect(shippingTrigger).toHaveAttribute('aria-expanded', 'true');
        expect(shippingPanel).toHaveTextContent('Orders arrive within three working days.');

        await user.click(shippingTrigger);

        expect(shippingTrigger).toHaveAttribute('aria-expanded', 'false');
        expect(shippingPanel).not.toBeVisible();
    });

    it.each([
        ['Enter', '{Enter}'],
        ['Space', '[Space]'],
    ])('opens and closes an item with %s', async (_keyName, key) => {
        const user = userEvent.setup();
        render(<Accordion items={ITEMS} />);

        const shippingTrigger = screen.getByRole('button', { name: 'How long does shipping take?' });

        await user.tab();
        await user.keyboard(key);

        const shippingPanel = screen.getByRole('region', { name: 'How long does shipping take?' });

        expect(shippingTrigger).toHaveFocus();
        expect(shippingTrigger).toHaveAttribute('aria-expanded', 'true');
        expect(shippingPanel).toHaveTextContent('Orders arrive within three working days.');

        await user.keyboard(key);

        expect(shippingTrigger).toHaveAttribute('aria-expanded', 'false');
        expect(shippingPanel).not.toBeVisible();
    });

    it('closes the open item when another opens', async () => {
        const user = userEvent.setup();
        render(<Accordion items={ITEMS} />);

        const shippingTrigger = screen.getByRole('button', { name: 'How long does shipping take?' });
        const returnsTrigger = screen.getByRole('button', { name: 'Can I return an order?' });

        await user.click(shippingTrigger);
        await user.click(returnsTrigger);

        expect(shippingTrigger).toHaveAttribute('aria-expanded', 'false');
        expect(returnsTrigger).toHaveAttribute('aria-expanded', 'true');
    });

    it('keeps more than one item open with multiple', async () => {
        const user = userEvent.setup();
        render(<Accordion items={ITEMS} multiple />);

        const shippingTrigger = screen.getByRole('button', { name: 'How long does shipping take?' });
        const returnsTrigger = screen.getByRole('button', { name: 'Can I return an order?' });

        await user.click(shippingTrigger);
        await user.click(returnsTrigger);

        expect(shippingTrigger).toHaveAttribute('aria-expanded', 'true');
        expect(returnsTrigger).toHaveAttribute('aria-expanded', 'true');
    });

    it("keeps a closed item's content in the page, hidden until found", () => {
        render(<Accordion items={ITEMS} />);

        const shippingContent = screen.getByText('Orders arrive within three working days.');

        expect(shippingContent.parentElement).toHaveAttribute('hidden', 'until-found');
    });

    it("leaves a closed item's content out of the page with hiddenUntilFound false", () => {
        render(<Accordion items={ITEMS} hiddenUntilFound={false} />);

        const shippingContent = screen.queryByText('Orders arrive within three working days.');

        expect(shippingContent).not.toBeInTheDocument();
    });

    it('puts each trigger in a level 3 heading by default', () => {
        render(<Accordion items={ITEMS} />);

        const shippingHeading = screen.getByRole('heading', { name: 'How long does shipping take?' });

        expect(shippingHeading.tagName).toBe('H3');
    });

    it.each([2, 4] as const)('puts each trigger in a heading of level %i from headingLevel', headingLevel => {
        render(<Accordion items={ITEMS} headingLevel={headingLevel} />);

        const shippingHeading = screen.getByRole('heading', { name: 'How long does shipping take?' });

        expect(shippingHeading.tagName).toBe(`H${headingLevel}`);
    });

    it("points an item's chevron up while it's open", async () => {
        const user = userEvent.setup();
        render(<Accordion items={ITEMS} />);

        const shippingTrigger = screen.getByRole('button', { name: 'How long does shipping take?' });
        const chevron = shippingTrigger.querySelector('svg');
        await user.click(shippingTrigger);

        expect(chevron).toHaveAttribute('data-orientation', 'up');
    });

    it('has no accessibility violations', async () => {
        render(<Accordion items={ITEMS} defaultValue={[ITEMS[0].value]} />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
