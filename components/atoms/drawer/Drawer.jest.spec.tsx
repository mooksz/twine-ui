// Generated from Drawer.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { runAxe } from '@/utils/run-axe';
import { DICTIONARIES } from '@/dictionary/dictionaries';
import { Drawer } from './Drawer';
import css from './Drawer.module.scss';

const { t } = DICTIONARIES.en;

const TRIGGER = 'Open menu';
const TITLE = 'Menu';
const FIRST_ITEM = 'Home';
const LAST_ITEM = 'Contact';
const CLOSE_LABEL = 'Close navigation';
const DESCRIPTION = 'Pick a page to go to.';

describe('Drawer', () => {
    it('opens from its trigger, named by its title', async () => {
        const user = userEvent.setup();
        render(<Drawer trigger={<button type="button">{TRIGGER}</button>} title={TITLE} />);

        const trigger = screen.getByRole('button', { name: TRIGGER });

        await user.click(trigger);

        const drawer = screen.queryByRole('dialog', { name: TITLE });

        expect(drawer).toBeInTheDocument();
    });

    it('shows its title', () => {
        render(<Drawer title={TITLE} defaultOpen />);

        const title = screen.getByRole('heading', { name: TITLE });

        expect(title).not.toHaveClass('sr-only');
    });

    it('hides its title visually with titleSrOnly', () => {
        render(<Drawer title={TITLE} titleSrOnly defaultOpen />);

        const title = screen.getByRole('heading', { name: TITLE });

        expect(title).toHaveClass('sr-only');
    });

    it('names its close button with closeLabel', () => {
        render(<Drawer title={TITLE} closeLabel={CLOSE_LABEL} defaultOpen />);

        const closeButton = screen.queryByRole('button', { name: CLOSE_LABEL });

        expect(closeButton).toBeInTheDocument();
    });

    it('is described by its description', () => {
        render(<Drawer title={TITLE} description={DESCRIPTION} defaultOpen />);

        const drawer = screen.getByRole('dialog', { name: TITLE });

        expect(drawer).toHaveAccessibleDescription(DESCRIPTION);
    });

    it('slides in from the right by default', () => {
        render(<Drawer title={TITLE} defaultOpen />);

        const drawer = screen.getByRole('dialog', { name: TITLE });

        expect(drawer).toHaveClass(css.right);
    });

    it('slides in from its side', () => {
        render(<Drawer title={TITLE} side="bottom" defaultOpen />);

        const drawer = screen.getByRole('dialog', { name: TITLE });

        expect(drawer).toHaveClass(css.bottom);
        expect(drawer).not.toHaveClass(css.right);
    });

    it('keeps focus inside while it is open', async () => {
        const user = userEvent.setup();
        render(
            <Drawer trigger={<button type="button">{TRIGGER}</button>} title={TITLE}>
                <button type="button">{FIRST_ITEM}</button>
                <button type="button">{LAST_ITEM}</button>
            </Drawer>,
        );

        const trigger = screen.getByRole('button', { name: TRIGGER });

        await user.click(trigger);

        const drawer = screen.getByRole('dialog', { name: TITLE });
        const lastItem = screen.getByRole('button', { name: LAST_ITEM });

        await user.click(lastItem);
        await user.tab();

        await waitFor(() => expect(drawer).toContainElement(document.activeElement as HTMLElement));
        expect(trigger).not.toHaveFocus();
    });

    it('closes with Escape', async () => {
        const user = userEvent.setup();
        render(<Drawer trigger={<button type="button">{TRIGGER}</button>} title={TITLE} />);

        const trigger = screen.getByRole('button', { name: TRIGGER });

        await user.click(trigger);
        await user.keyboard('{Escape}');

        const drawer = screen.queryByRole('dialog', { name: TITLE });

        expect(drawer).not.toBeInTheDocument();
    });

    it('closes with its close button', async () => {
        const user = userEvent.setup();
        render(<Drawer trigger={<button type="button">{TRIGGER}</button>} title={TITLE} />);

        const trigger = screen.getByRole('button', { name: TRIGGER });

        await user.click(trigger);

        const closeButton = screen.getByRole('button', { name: t('drawer.close') });

        await user.click(closeButton);

        const drawer = screen.queryByRole('dialog', { name: TITLE });

        expect(drawer).not.toBeInTheDocument();
    });

    it('closes with a click on the backdrop', async () => {
        const user = userEvent.setup();
        render(<Drawer trigger={<button type="button">{TRIGGER}</button>} title={TITLE} />);

        const trigger = screen.getByRole('button', { name: TRIGGER });

        await user.click(trigger);
        await user.click(document.body);

        const drawer = screen.queryByRole('dialog', { name: TITLE });

        expect(drawer).not.toBeInTheDocument();
    });

    it('stays open on a click on the backdrop with disablePointerDismissal', async () => {
        const user = userEvent.setup();
        render(<Drawer trigger={<button type="button">{TRIGGER}</button>} title={TITLE} disablePointerDismissal />);

        const trigger = screen.getByRole('button', { name: TRIGGER });

        await user.click(trigger);
        await user.click(document.body);

        const drawer = screen.getByRole('dialog', { name: TITLE });

        expect(drawer).toBeInTheDocument();
    });

    it('calls onOpenChangeComplete once it has closed', async () => {
        const user = userEvent.setup();
        const onOpenChangeComplete = jest.fn();
        render(<Drawer title={TITLE} defaultOpen onOpenChangeComplete={onOpenChangeComplete} />);

        const closeButton = screen.getByRole('button', { name: t('drawer.close') });

        await user.click(closeButton);

        await waitFor(() => expect(onOpenChangeComplete).toHaveBeenCalledWith(false));
    });

    it('passes its id and data attributes on to its popup', () => {
        render(<Drawer title={TITLE} defaultOpen id="own-id" data-track="order" />);

        const drawer = screen.getByRole('dialog', { name: TITLE });

        expect(drawer).toHaveAttribute('id', 'own-id');
        expect(drawer).toHaveAttribute('data-track', 'order');
    });

    it('points its ref at its popup', () => {
        const ref = createRef<HTMLDivElement>();
        render(<Drawer ref={ref} title={TITLE} defaultOpen />);

        const drawer = screen.getByRole('dialog', { name: TITLE });

        expect(ref.current).toBe(drawer);
    });

    it('has no accessibility violations', async () => {
        render(<Drawer defaultOpen title={TITLE} description={DESCRIPTION} />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
