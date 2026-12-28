// Generated from AlertDialog.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, type ReactNode, type Ref } from 'react';
import { runAxe } from '@/utils/run-axe';
import type { DialogSize } from '@/types/dialog';
import { AlertDialog } from './AlertDialog';
import css from './AlertDialog.module.scss';

const TRIGGER = 'Delete account';
const TITLE = 'Delete your account?';
const CANCEL = 'Cancel';
const CONFIRM = 'Delete';
const CONFIRM_LOADING = 'Deleting…';

type OpenAlertDialogOptions = {
    ref?: Ref<HTMLDivElement>;
    size?: DialogSize;
    description?: ReactNode;
    children?: ReactNode;
    onConfirm?: () => void | boolean | Promise<unknown>;
    confirmLoading?: boolean;
    confirmLoadingLabel?: string;
    confirmDisabled?: boolean;
};

async function openAlertDialog(options: OpenAlertDialogOptions = {}) {
    const {
        ref,
        size,
        description,
        children,
        onConfirm = jest.fn(),
        confirmLoading,
        confirmLoadingLabel,
        confirmDisabled,
    } = options;
    const user = userEvent.setup();
    render(
        <AlertDialog
            ref={ref}
            size={size}
            trigger={<button type="button">{TRIGGER}</button>}
            type="error"
            title={TITLE}
            description={description}
            cancelLabel={CANCEL}
            confirmLabel={CONFIRM}
            confirmLoading={confirmLoading}
            confirmLoadingLabel={confirmLoadingLabel}
            confirmDisabled={confirmDisabled}
            onConfirm={onConfirm}
        >
            {children}
        </AlertDialog>,
    );

    const trigger = screen.getByRole('button', { name: TRIGGER });

    await user.click(trigger);

    return { user };
}

function fakeOverflowingContent() {
    jest.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockReturnValue(1000);
    jest.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(500);
}

describe('AlertDialog', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('opens from its trigger as an alert dialog named by its title', async () => {
        await openAlertDialog();

        const alertDialog = screen.queryByRole('alertdialog', { name: TITLE });

        expect(alertDialog).toBeInTheDocument();
    });

    it('starts with focus on its cancel button', async () => {
        await openAlertDialog();

        const cancelButton = screen.getByRole('button', { name: CANCEL });

        await waitFor(() => expect(cancelButton).toHaveFocus());
    });

    it('starts with focus on itself when its content is taller than the popup', async () => {
        fakeOverflowingContent();
        await openAlertDialog();

        const alertDialog = screen.getByRole('alertdialog', { name: TITLE });

        await waitFor(() => expect(alertDialog).toHaveFocus());
    });

    it('starts with focus on its cancel button when its description holds a link', async () => {
        await openAlertDialog({
            description: (
                <>
                    Read the <a href="/terms">terms</a> first.
                </>
            ),
        });

        const cancelButton = screen.getByRole('button', { name: CANCEL });

        await waitFor(() => expect(cancelButton).toHaveFocus());
    });

    it('starts with focus on its cancel button when its children hold a link', async () => {
        await openAlertDialog({
            children: (
                <p>
                    Read the <a href="/terms">terms</a> first.
                </p>
            ),
        });

        const cancelButton = screen.getByRole('button', { name: CANCEL });

        await waitFor(() => expect(cancelButton).toHaveFocus());
    });

    it('closes with Escape', async () => {
        const { user } = await openAlertDialog();

        await user.keyboard('{Escape}');

        const alertDialog = screen.queryByRole('alertdialog', { name: TITLE });

        expect(alertDialog).not.toBeInTheDocument();
    });

    it('stays open on Escape while the Promise onConfirm returns is pending', async () => {
        const { promise } = Promise.withResolvers<void>();
        const { user } = await openAlertDialog({ onConfirm: () => promise });

        const confirmButton = screen.getByRole('button', { name: CONFIRM });

        await user.click(confirmButton);
        await user.keyboard('{Escape}');

        const alertDialog = screen.queryByRole('alertdialog', { name: TITLE });

        expect(alertDialog).toBeInTheDocument();
    });

    it('stays open on Escape with confirmLoading', async () => {
        const { user } = await openAlertDialog({ confirmLoading: true });

        await user.keyboard('{Escape}');

        const alertDialog = screen.queryByRole('alertdialog', { name: TITLE });

        expect(alertDialog).toBeInTheDocument();
    });

    it('does not confirm when closed with Escape', async () => {
        const onConfirm = jest.fn();
        const { user } = await openAlertDialog({ onConfirm });

        await user.keyboard('{Escape}');

        expect(onConfirm).not.toHaveBeenCalled();
    });

    it('closes with its cancel button', async () => {
        const { user } = await openAlertDialog();

        const cancelButton = screen.getByRole('button', { name: CANCEL });

        await user.click(cancelButton);

        const alertDialog = screen.queryByRole('alertdialog', { name: TITLE });

        expect(alertDialog).not.toBeInTheDocument();
    });

    it('does not confirm when closed with its cancel button', async () => {
        const onConfirm = jest.fn();
        const { user } = await openAlertDialog({ onConfirm });

        const cancelButton = screen.getByRole('button', { name: CANCEL });

        await user.click(cancelButton);

        expect(onConfirm).not.toHaveBeenCalled();
    });

    it('calls onConfirm when its confirm button is clicked', async () => {
        const onConfirm = jest.fn();
        const { user } = await openAlertDialog({ onConfirm });

        const confirmButton = screen.getByRole('button', { name: CONFIRM });

        await user.click(confirmButton);

        expect(onConfirm).toHaveBeenCalledTimes(1);
    });

    it('closes right away when its confirm button is clicked and onConfirm returns nothing', async () => {
        const { user } = await openAlertDialog();

        const confirmButton = screen.getByRole('button', { name: CONFIRM });

        await user.click(confirmButton);

        const alertDialog = screen.queryByRole('alertdialog', { name: TITLE });

        expect(alertDialog).not.toBeInTheDocument();
    });

    it('marks its confirm button busy while the Promise onConfirm returns is pending', async () => {
        const { promise } = Promise.withResolvers<void>();
        const { user } = await openAlertDialog({ onConfirm: () => promise });

        const confirmButton = screen.getByRole('button', { name: CONFIRM });

        await user.click(confirmButton);

        expect(confirmButton).toHaveAttribute('aria-busy', 'true');
    });

    it('calls onConfirm once with confirmDisabled={false} while the Promise it returns is pending', async () => {
        const { promise } = Promise.withResolvers<void>();
        const onConfirm = jest.fn(() => promise);
        const { user } = await openAlertDialog({ onConfirm, confirmDisabled: false });

        const confirmButton = screen.getByRole('button', { name: CONFIRM });

        await user.click(confirmButton);
        await user.click(confirmButton);

        expect(onConfirm).toHaveBeenCalledTimes(1);
    });

    it('shows confirmLoadingLabel on its confirm button while the Promise onConfirm returns is pending', async () => {
        const { promise } = Promise.withResolvers<void>();
        const { user } = await openAlertDialog({ onConfirm: () => promise, confirmLoadingLabel: CONFIRM_LOADING });

        const confirmButton = screen.getByRole('button', { name: CONFIRM });

        await user.click(confirmButton);

        expect(confirmButton).toHaveAccessibleName(CONFIRM_LOADING);
    });

    it('closes when the Promise onConfirm returns resolves', async () => {
        const { promise, resolve } = Promise.withResolvers<void>();
        const { user } = await openAlertDialog({ onConfirm: () => promise });

        const alertDialog = screen.getByRole('alertdialog', { name: TITLE });
        const confirmButton = screen.getByRole('button', { name: CONFIRM });

        await user.click(confirmButton);
        resolve();

        await waitFor(() => expect(alertDialog).not.toBeInTheDocument());
    });

    it('closes when the Promise onConfirm returns resolves to an empty value other than false', async () => {
        const { user } = await openAlertDialog({ onConfirm: () => Promise.resolve(null) });

        const alertDialog = screen.getByRole('alertdialog', { name: TITLE });
        const confirmButton = screen.getByRole('button', { name: CONFIRM });

        await user.click(confirmButton);

        await waitFor(() => expect(alertDialog).not.toBeInTheDocument());
    });

    it('stays open when onConfirm returns false', async () => {
        const { user } = await openAlertDialog({ onConfirm: () => false });

        const confirmButton = screen.getByRole('button', { name: CONFIRM });

        await user.click(confirmButton);

        const alertDialog = screen.queryByRole('alertdialog', { name: TITLE });

        expect(alertDialog).toBeInTheDocument();
        expect(alertDialog).not.toHaveAttribute('data-ending-style');
    });

    it('stays open when the Promise onConfirm returns resolves to false', async () => {
        const { promise, resolve } = Promise.withResolvers<boolean>();
        const { user } = await openAlertDialog({ onConfirm: () => promise });

        const confirmButton = screen.getByRole('button', { name: CONFIRM });

        await user.click(confirmButton);
        resolve(false);

        await waitFor(() => expect(confirmButton).not.toHaveAttribute('aria-busy'));

        const alertDialog = screen.queryByRole('alertdialog', { name: TITLE });

        expect(alertDialog).toBeInTheDocument();
    });

    describe('when onConfirm fails', () => {
        const onUnhandledRejection = jest.fn();
        let runnerListeners: NodeJS.UnhandledRejectionListener[] = [];

        // The test runner fails a run with an unhandled rejection, so these specs listen for it in its place.
        beforeEach(() => {
            onUnhandledRejection.mockReset();
            runnerListeners = process.listeners('unhandledRejection');
            process.removeAllListeners('unhandledRejection');
            process.on('unhandledRejection', onUnhandledRejection);
        });

        afterEach(() => {
            process.removeAllListeners('unhandledRejection');
            runnerListeners.forEach(listener => process.on('unhandledRejection', listener));
        });

        it('stays open and stops marking its confirm button busy when the Promise rejects', async () => {
            const { promise, reject } = Promise.withResolvers<void>();
            const { user } = await openAlertDialog({ onConfirm: () => promise });

            const confirmButton = screen.getByRole('button', { name: CONFIRM });

            await user.click(confirmButton);
            reject(new Error('Failed'));

            await waitFor(() => expect(confirmButton).not.toHaveAttribute('aria-busy'));

            const alertDialog = screen.queryByRole('alertdialog', { name: TITLE });

            expect(alertDialog).toBeInTheDocument();
            await waitFor(() => expect(onUnhandledRejection).toHaveBeenCalled());
        });

        it("doesn't hide the error when the Promise rejects", async () => {
            const error = new Error('Failed');
            const { user } = await openAlertDialog({ onConfirm: () => Promise.reject(error) });

            const confirmButton = screen.getByRole('button', { name: CONFIRM });

            await user.click(confirmButton);

            await waitFor(() => expect(onUnhandledRejection).toHaveBeenCalledWith(error, expect.anything()));
        });

        it("stays open and doesn't hide the error when it throws without a Promise", async () => {
            const error = new Error('Failed');
            const { user } = await openAlertDialog({
                onConfirm: () => {
                    throw error;
                },
            });

            const confirmButton = screen.getByRole('button', { name: CONFIRM });

            await user.click(confirmButton);

            await waitFor(() => expect(onUnhandledRejection).toHaveBeenCalledWith(error, expect.anything()));

            const alertDialog = screen.queryByRole('alertdialog', { name: TITLE });

            expect(alertDialog).toBeInTheDocument();
            expect(alertDialog).not.toHaveAttribute('data-ending-style');
            expect(confirmButton).not.toHaveAttribute('aria-busy');
        });
    });

    it('calls onOpenChange with false when its confirm button is clicked while controlled', async () => {
        const onOpenChange = jest.fn();
        const user = userEvent.setup();
        render(
            <AlertDialog
                open
                onOpenChange={onOpenChange}
                type="error"
                title={TITLE}
                cancelLabel={CANCEL}
                confirmLabel={CONFIRM}
                onConfirm={jest.fn()}
            />,
        );

        const confirmButton = screen.getByRole('button', { name: CONFIRM });

        await user.click(confirmButton);

        expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything());
    });

    it('calls onOpenChangeComplete once it has closed', async () => {
        const onOpenChangeComplete = jest.fn();
        const user = userEvent.setup();
        render(
            <AlertDialog
                defaultOpen
                onOpenChangeComplete={onOpenChangeComplete}
                type="error"
                title={TITLE}
                cancelLabel={CANCEL}
                confirmLabel={CONFIRM}
                onConfirm={jest.fn()}
            />,
        );

        const cancelButton = screen.getByRole('button', { name: CANCEL });

        await user.click(cancelButton);

        await waitFor(() => expect(onOpenChangeComplete).toHaveBeenCalledWith(false));
    });

    it('shows confirmLoadingLabel on its confirm button with confirmLoading', async () => {
        await openAlertDialog({ confirmLoading: true, confirmLoadingLabel: CONFIRM_LOADING });

        const confirmButton = screen.queryByRole('button', { name: CONFIRM_LOADING });

        expect(confirmButton).toBeInTheDocument();
    });

    it('marks its confirm button busy with confirmLoading', async () => {
        await openAlertDialog({ confirmLoading: true });

        const confirmButton = screen.getByRole('button', { name: CONFIRM });

        expect(confirmButton).toHaveAttribute('aria-busy', 'true');
    });

    it('disables its cancel button while the Promise onConfirm returns is pending', async () => {
        const { promise } = Promise.withResolvers<void>();
        const { user } = await openAlertDialog({ onConfirm: () => promise });

        const confirmButton = screen.getByRole('button', { name: CONFIRM });
        const cancelButton = screen.getByRole('button', { name: CANCEL });

        await user.click(confirmButton);

        expect(cancelButton).toBeDisabled();
    });

    it('disables its cancel button with confirmLoading', async () => {
        await openAlertDialog({ confirmLoading: true });

        const cancelButton = screen.getByRole('button', { name: CANCEL });

        expect(cancelButton).toBeDisabled();
    });

    it('disables its confirm button with confirmDisabled', async () => {
        await openAlertDialog({ confirmDisabled: true });

        const confirmButton = screen.getByRole('button', { name: CONFIRM });

        expect(confirmButton).toBeDisabled();
    });

    it('stays open on a click outside it', async () => {
        const { user } = await openAlertDialog();

        await user.click(document.body);

        const alertDialog = screen.queryByRole('alertdialog', { name: TITLE });

        expect(alertDialog).toBeInTheDocument();
    });

    it('takes the medium size by default', async () => {
        await openAlertDialog();

        const alertDialog = screen.getByRole('alertdialog', { name: TITLE });

        expect(alertDialog).toHaveClass(css['size-md']);
    });

    it.each(['md', 'lg'] as const)('takes the width of size %s', async size => {
        await openAlertDialog({ size });

        const alertDialog = screen.getByRole('alertdialog', { name: TITLE });

        expect(alertDialog).toHaveClass(css[`size-${size}`]);
    });

    it('passes its id and data attributes on to its popup', () => {
        render(
            <AlertDialog
                defaultOpen
                type="error"
                title={TITLE}
                cancelLabel={CANCEL}
                confirmLabel={CONFIRM}
                onConfirm={jest.fn()}
                id="own-id"
                data-track="order"
            />,
        );

        const alertDialog = screen.getByRole('alertdialog', { name: TITLE });

        expect(alertDialog).toHaveAttribute('id', 'own-id');
        expect(alertDialog).toHaveAttribute('data-track', 'order');
    });

    it('points its ref at its popup', async () => {
        const ref = createRef<HTMLDivElement>();
        await openAlertDialog({ ref });

        const alertDialog = screen.getByRole('alertdialog', { name: TITLE });

        expect(ref.current).toBe(alertDialog);
    });

    it('starts with focus on itself when its content is taller than the popup, with a ref of its own', async () => {
        fakeOverflowingContent();
        await openAlertDialog({ ref: createRef<HTMLDivElement>() });

        const alertDialog = screen.getByRole('alertdialog', { name: TITLE });

        await waitFor(() => expect(alertDialog).toHaveFocus());
    });

    it("doesn't call a callback ref again when it renders again", () => {
        const ref = jest.fn();
        const { rerender } = render(
            <AlertDialog
                ref={ref}
                defaultOpen
                type="error"
                title="Before"
                cancelLabel={CANCEL}
                confirmLabel={CONFIRM}
                onConfirm={jest.fn()}
            />,
        );

        rerender(
            <AlertDialog
                ref={ref}
                defaultOpen
                type="error"
                title="After"
                cancelLabel={CANCEL}
                confirmLabel={CONFIRM}
                onConfirm={jest.fn()}
            />,
        );

        expect(ref).toHaveBeenCalledTimes(1);
    });

    it('has no accessibility violations', async () => {
        render(
            <AlertDialog
                defaultOpen
                type="error"
                title={TITLE}
                description="You can't undo this."
                cancelLabel={CANCEL}
                confirmLabel={CONFIRM}
                onConfirm={jest.fn()}
            />,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
