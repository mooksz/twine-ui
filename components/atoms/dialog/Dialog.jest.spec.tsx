// Generated from Dialog.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { runAxe } from '@/utils/run-axe';
import { DICTIONARIES } from '@/dictionary/dictionaries';
import headingCss from '../heading/Heading.module.scss';
import { Dialog } from './Dialog';
import css from './Dialog.module.scss';

const { t } = DICTIONARIES.en;

const TRIGGER = 'Open dialog';
const TITLE = 'Skip this step?';
const CANCEL = 'Cancel';
const CONFIRM = 'Skip';

function fakeOverflowingContent() {
    jest.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockReturnValue(1000);
    jest.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(500);
}

describe('Dialog', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('opens from its trigger, named by its title', async () => {
        const user = userEvent.setup();
        render(<Dialog trigger={<button type="button">{TRIGGER}</button>} title={TITLE} />);

        const trigger = screen.getByRole('button', { name: TRIGGER });

        await user.click(trigger);

        const dialog = screen.queryByRole('dialog', { name: TITLE });

        expect(dialog).toBeInTheDocument();
    });

    it('is described by its description', () => {
        render(<Dialog defaultOpen title={TITLE} description="Your progress is saved." />);

        const dialog = screen.getByRole('dialog', { name: TITLE });

        expect(dialog).toHaveAccessibleDescription('Your progress is saved.');
    });

    it('keeps focus inside while it is open', async () => {
        const user = userEvent.setup();
        render(
            <Dialog
                trigger={<button type="button">{TRIGGER}</button>}
                title={TITLE}
                actions={
                    <>
                        <button type="button">{CANCEL}</button>
                        <button type="button">{CONFIRM}</button>
                    </>
                }
            />,
        );

        const trigger = screen.getByRole('button', { name: TRIGGER });

        await user.click(trigger);

        const dialog = screen.getByRole('dialog', { name: TITLE });
        const confirmButton = screen.getByRole('button', { name: CONFIRM });

        await user.click(confirmButton);
        await user.tab();

        await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement));
        expect(trigger).not.toHaveFocus();
    });

    it('closes with Escape', async () => {
        const user = userEvent.setup();
        render(<Dialog trigger={<button type="button">{TRIGGER}</button>} title={TITLE} />);

        const trigger = screen.getByRole('button', { name: TRIGGER });

        await user.click(trigger);
        await user.keyboard('{Escape}');

        const dialog = screen.queryByRole('dialog', { name: TITLE });

        expect(dialog).not.toBeInTheDocument();
    });

    it('returns focus to its trigger when closed with Escape', async () => {
        const user = userEvent.setup();
        render(<Dialog trigger={<button type="button">{TRIGGER}</button>} title={TITLE} />);

        const trigger = screen.getByRole('button', { name: TRIGGER });

        await user.click(trigger);
        await user.keyboard('{Escape}');

        await waitFor(() => expect(trigger).toHaveFocus());
    });

    it('closes with its close button', async () => {
        const user = userEvent.setup();
        render(<Dialog trigger={<button type="button">{TRIGGER}</button>} title={TITLE} />);

        const trigger = screen.getByRole('button', { name: TRIGGER });

        await user.click(trigger);

        const closeButton = screen.getByRole('button', { name: t('dialog.close') });

        await user.click(closeButton);

        const dialog = screen.queryByRole('dialog', { name: TITLE });

        expect(dialog).not.toBeInTheDocument();
    });

    it('returns focus to its trigger when closed with its close button', async () => {
        const user = userEvent.setup();
        render(<Dialog trigger={<button type="button">{TRIGGER}</button>} title={TITLE} />);

        const trigger = screen.getByRole('button', { name: TRIGGER });

        await user.click(trigger);

        const closeButton = screen.getByRole('button', { name: t('dialog.close') });

        await user.click(closeButton);

        await waitFor(() => expect(trigger).toHaveFocus());
    });

    it('closes with a click outside it', async () => {
        const user = userEvent.setup();
        render(<Dialog trigger={<button type="button">{TRIGGER}</button>} title={TITLE} />);

        const trigger = screen.getByRole('button', { name: TRIGGER });

        await user.click(trigger);
        await user.click(document.body);

        const dialog = screen.queryByRole('dialog', { name: TITLE });

        expect(dialog).not.toBeInTheDocument();
    });

    it('stays open on a click outside it with disablePointerDismissal', async () => {
        const user = userEvent.setup();
        render(<Dialog trigger={<button type="button">{TRIGGER}</button>} title={TITLE} disablePointerDismissal />);

        const trigger = screen.getByRole('button', { name: TRIGGER });

        await user.click(trigger);
        await user.click(document.body);

        const dialog = screen.getByRole('dialog', { name: TITLE });

        expect(dialog).toBeInTheDocument();
    });

    it('calls onOpenChangeComplete once it has closed', async () => {
        const user = userEvent.setup();
        const onOpenChangeComplete = jest.fn();
        render(<Dialog title={TITLE} defaultOpen onOpenChangeComplete={onOpenChangeComplete} />);

        const closeButton = screen.getByRole('button', { name: t('dialog.close') });

        await user.click(closeButton);

        await waitFor(() => expect(onOpenChangeComplete).toHaveBeenCalledWith(false));
    });

    it('takes the medium size by default', () => {
        render(<Dialog defaultOpen title={TITLE} />);

        const dialog = screen.getByRole('dialog', { name: TITLE });

        expect(dialog).toHaveClass(css['size-md']);
    });

    it.each(['md', 'lg'] as const)('takes the width of size %s', size => {
        render(<Dialog defaultOpen size={size} title={TITLE} />);

        const dialog = screen.getByRole('dialog', { name: TITLE });

        expect(dialog).toHaveClass(css[`size-${size}`]);
    });

    it('starts with focus on itself when its content is taller than the popup', async () => {
        fakeOverflowingContent();
        const user = userEvent.setup();
        render(
            <Dialog
                trigger={<button type="button">{TRIGGER}</button>}
                title={TITLE}
                actions={<button type="button">{CONFIRM}</button>}
            />,
        );

        const trigger = screen.getByRole('button', { name: TRIGGER });

        await user.click(trigger);

        const dialog = screen.getByRole('dialog', { name: TITLE });

        await waitFor(() => expect(dialog).toHaveFocus());
    });

    it('starts with focus on its first control when its content fits', async () => {
        const user = userEvent.setup();
        render(
            <Dialog
                trigger={<button type="button">{TRIGGER}</button>}
                title={TITLE}
                actions={<button type="button">{CONFIRM}</button>}
            />,
        );

        const trigger = screen.getByRole('button', { name: TRIGGER });

        await user.click(trigger);

        const confirmButton = screen.getByRole('button', { name: CONFIRM });

        await waitFor(() => expect(confirmButton).toHaveFocus());
    });

    it('drops the title margin with only a title', async () => {
        const user = userEvent.setup();
        render(<Dialog trigger={<button type="button">{TRIGGER}</button>} title={TITLE} />);

        const trigger = screen.getByRole('button', { name: TRIGGER });

        await user.click(trigger);

        const heading = screen.getByRole('heading', { name: TITLE });

        expect(heading).toHaveClass(headingCss['no-margin-bottom']);
    });

    it('keeps the title margin with content below it', async () => {
        const user = userEvent.setup();
        render(
            <Dialog trigger={<button type="button">{TRIGGER}</button>} title={TITLE}>
                Content
            </Dialog>,
        );

        const trigger = screen.getByRole('button', { name: TRIGGER });

        await user.click(trigger);

        const heading = screen.getByRole('heading', { name: TITLE });

        expect(heading).not.toHaveClass(headingCss['no-margin-bottom']);
    });

    it('passes its id and data attributes on to its popup', () => {
        render(<Dialog title={TITLE} defaultOpen id="own-id" data-track="order" />);

        const dialog = screen.getByRole('dialog', { name: TITLE });

        expect(dialog).toHaveAttribute('id', 'own-id');
        expect(dialog).toHaveAttribute('data-track', 'order');
    });

    it('points its ref at its popup', () => {
        const ref = createRef<HTMLDivElement>();
        render(<Dialog ref={ref} title={TITLE} defaultOpen />);

        const dialog = screen.getByRole('dialog', { name: TITLE });

        expect(ref.current).toBe(dialog);
    });

    it('starts with focus on itself when its content is taller than the popup, with a ref of its own', async () => {
        fakeOverflowingContent();
        render(
            <Dialog
                ref={createRef<HTMLDivElement>()}
                title={TITLE}
                defaultOpen
                actions={<button type="button">{CONFIRM}</button>}
            />,
        );

        const dialog = screen.getByRole('dialog', { name: TITLE });

        await waitFor(() => expect(dialog).toHaveFocus());
    });

    it("doesn't call a callback ref again when it renders again", () => {
        const ref = jest.fn();
        const { rerender } = render(<Dialog ref={ref} title="Before" defaultOpen />);

        rerender(<Dialog ref={ref} title="After" defaultOpen />);

        expect(ref).toHaveBeenCalledTimes(1);
    });

    it('has no accessibility violations', async () => {
        render(<Dialog defaultOpen title={TITLE} description="Your progress is saved." />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
