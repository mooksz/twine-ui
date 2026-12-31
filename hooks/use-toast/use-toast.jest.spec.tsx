// Generated from use-toast.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { act, renderHook, screen } from '@testing-library/react';
import type { PropsWithChildren } from 'react';
import { ToastProvider } from '@/components/atoms/toast/ToastProvider';
import { useToast } from './use-toast';

const TITLE = 'Message sent';

function renderUseToast() {
    return renderHook(() => useToast(), {
        wrapper: ({ children }: PropsWithChildren) => <ToastProvider>{children}</ToastProvider>,
    });
}

describe('useToast', () => {
    it('shows a toast with the title through showToast', () => {
        const { result } = renderUseToast();

        act(() => result.current.showToast({ type: 'success', title: TITLE }));

        const toast = screen.getByRole('dialog', { name: TITLE });

        expect(toast).toBeInTheDocument();
    });

    it('announces an error toast right away, as an alert', () => {
        const { result } = renderUseToast();

        act(() => result.current.showToast({ type: 'error', title: TITLE }));

        const alert = screen.getByRole('alert');

        expect(alert).toHaveTextContent(TITLE);
    });

    it.each(['info', 'success', 'warning'] as const)('announces a %s toast politely, not as an alert', type => {
        const { result } = renderUseToast();

        act(() => result.current.showToast({ type, title: TITLE }));

        const alert = screen.queryByRole('alert');

        expect(alert).not.toBeInTheDocument();
    });

    it('lets the priority it gets win from the default', () => {
        const { result } = renderUseToast();

        act(() => result.current.showToast({ type: 'error', title: TITLE, priority: 'low' }));

        const alert = screen.queryByRole('alert');

        expect(alert).not.toBeInTheDocument();
    });
});
