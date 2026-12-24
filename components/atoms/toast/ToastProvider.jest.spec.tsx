// Generated from ToastProvider.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { runAxe } from '@/utils/run-axe';
import { dictionary } from '@/dictionary/dictionary';
import { useToast, type ShowToastOptions } from '@/hooks/use-toast/use-toast';
import { ToastProvider } from './ToastProvider';
import toastCss from './toast-list/ToastList.module.scss';

const TITLE = 'Message sent';
const DESCRIPTION = "We'll reply within two working days.";
const SHOW = 'Show toast';

function ShowToastButton(props: Readonly<{ toast: ShowToastOptions }>) {
    const { toast } = props;
    const { showToast } = useToast();

    return (
        <button type="button" onClick={() => showToast(toast)}>
            {SHOW}
        </button>
    );
}

describe('ToastProvider', () => {
    it.each(['info', 'warning', 'success', 'error'] as const)(
        'shows a %s toast titled with a heading and described by its description',
        async type => {
            const user = userEvent.setup();
            render(
                <ToastProvider>
                    <ShowToastButton toast={{ type, title: TITLE, description: DESCRIPTION }} />
                </ToastProvider>,
            );

            const showButton = screen.getByRole('button', { name: SHOW });

            await user.click(showButton);

            const toast = screen.getByRole('dialog', { name: TITLE });
            const heading = screen.getByRole('heading', { level: 2, name: TITLE });

            expect(toast).toHaveClass(toastCss[type]);
            expect(toast).toHaveAccessibleDescription(DESCRIPTION);
            expect(toast).toContainElement(heading);
        },
    );

    it('announces its toasts to screen readers in a named live region', async () => {
        const user = userEvent.setup();
        render(
            <ToastProvider>
                <ShowToastButton toast={{ type: 'success', title: TITLE }} />
            </ToastProvider>,
        );

        const showButton = screen.getByRole('button', { name: SHOW });

        await user.click(showButton);

        const region = screen.getByRole('region', { name: dictionary('toast.notifications') });
        const toast = screen.getByRole('dialog', { name: TITLE });

        expect(region).toHaveAttribute('aria-live', 'polite');
        expect(region).toContainElement(toast);
    });

    it('dismisses a toast with its close button', async () => {
        const user = userEvent.setup();
        render(
            <ToastProvider>
                <ShowToastButton toast={{ type: 'success', title: TITLE }} />
            </ToastProvider>,
        );

        const showButton = screen.getByRole('button', { name: SHOW });

        await user.click(showButton);

        const closeButton = screen.getByLabelText(dictionary('toast.close'));

        await user.click(closeButton);

        const toast = screen.queryByRole('dialog', { name: TITLE });

        expect(toast).not.toBeInTheDocument();
    });

    it('dismisses a toast by itself after its timeout', async () => {
        const user = userEvent.setup();
        render(
            <ToastProvider timeout={100}>
                <ShowToastButton toast={{ type: 'success', title: TITLE }} />
            </ToastProvider>,
        );

        const showButton = screen.getByRole('button', { name: SHOW });

        await user.click(showButton);

        const toast = screen.getByRole('dialog', { name: TITLE });

        await waitFor(() => expect(toast).not.toBeInTheDocument());
    });

    it('marks the oldest toast limited once more than its limit show', async () => {
        const user = userEvent.setup();
        render(
            <ToastProvider limit={1}>
                <ShowToastButton toast={{ type: 'success', title: TITLE }} />
            </ToastProvider>,
        );

        const showButton = screen.getByRole('button', { name: SHOW });

        await user.click(showButton);

        const firstToast = screen.getByRole('dialog', { name: TITLE });

        await user.click(showButton);

        expect(firstToast).toHaveAttribute('data-limited');
    });

    it('passes the other options on to the toast', async () => {
        const user = userEvent.setup();
        const onClose = jest.fn();
        render(
            <ToastProvider>
                <ShowToastButton toast={{ type: 'success', title: TITLE, onClose }} />
            </ToastProvider>,
        );

        const showButton = screen.getByRole('button', { name: SHOW });

        await user.click(showButton);

        const closeButton = screen.getByLabelText(dictionary('toast.close'));

        await user.click(closeButton);

        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('has no accessibility violations', async () => {
        const user = userEvent.setup();
        render(
            <ToastProvider>
                <ShowToastButton toast={{ type: 'success', title: TITLE, description: DESCRIPTION }} />
            </ToastProvider>,
        );

        const showButton = screen.getByRole('button', { name: SHOW });

        await user.click(showButton);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
