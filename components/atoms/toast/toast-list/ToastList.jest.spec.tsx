// Generated from ToastList.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { act, render, screen } from '@testing-library/react';
import { Toast } from '@base-ui/react/toast';
import { DICTIONARIES } from '@/dictionary/dictionaries';
import headingCss from '../../heading/Heading.module.scss';
import { ToastList } from './ToastList';
import css from './ToastList.module.scss';

const { t } = DICTIONARIES.en;

const TITLE = 'Sending failed';
const DESCRIPTION = 'Check your connection and try again.';

describe('ToastList', () => {
    it('renders each toast with its type, title, description and close button', () => {
        const toastManager = Toast.createToastManager();
        render(
            <Toast.Provider toastManager={toastManager}>
                <ToastList />
            </Toast.Provider>,
        );

        act(() => {
            toastManager.add({ type: 'error', title: TITLE, description: DESCRIPTION });
        });

        const toast = screen.getByRole('dialog', { name: TITLE });
        const closeButton = screen.getByLabelText(t('toast.close'));

        expect(toast).toHaveClass(css.error);
        expect(toast).toHaveAccessibleDescription(DESCRIPTION);
        expect(toast).toContainElement(closeButton);
    });

    it.each([
        { title: 'without a type', type: undefined },
        { title: 'with an unknown type', type: 'unknown' },
    ])('shows a toast $title, without an icon', ({ type }) => {
        const toastManager = Toast.createToastManager();
        render(
            <Toast.Provider toastManager={toastManager}>
                <ToastList />
            </Toast.Provider>,
        );

        act(() => {
            toastManager.add({ type, title: TITLE });
        });

        const toast = screen.getByRole('dialog', { name: TITLE });

        expect(toast.firstElementChild).toHaveClass(css.content);
    });

    it('drops the title margin without a description', () => {
        const toastManager = Toast.createToastManager();
        render(
            <Toast.Provider toastManager={toastManager}>
                <ToastList />
            </Toast.Provider>,
        );

        act(() => {
            toastManager.add({ type: 'success', title: TITLE });
        });

        const heading = screen.getByRole('heading', { name: TITLE });

        expect(heading).toHaveClass(headingCss['no-margin-bottom']);
    });

    it('keeps the title margin with a description', () => {
        const toastManager = Toast.createToastManager();
        render(
            <Toast.Provider toastManager={toastManager}>
                <ToastList />
            </Toast.Provider>,
        );

        act(() => {
            toastManager.add({ type: 'error', title: TITLE, description: DESCRIPTION });
        });

        const heading = screen.getByRole('heading', { name: TITLE });

        expect(heading).not.toHaveClass(headingCss['no-margin-bottom']);
    });
});
