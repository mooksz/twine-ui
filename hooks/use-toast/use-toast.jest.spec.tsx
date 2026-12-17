// Generated from use-toast.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { act, renderHook, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from '@jest/globals';
import { ToastProvider } from '@/components/atoms/toast/ToastProvider';
import { useToast } from './use-toast';

const TITLE = 'Message sent';

describe('useToast', () => {
    it('shows a toast with the title through showToast', () => {
        const { result } = renderHook(() => useToast(), {
            wrapper: ({ children }: { children: ReactNode }) => <ToastProvider>{children}</ToastProvider>,
        });

        act(() => result.current.showToast({ type: 'success', title: TITLE }));

        const toast = screen.getByRole('dialog', { name: TITLE });

        expect(toast).toBeInTheDocument();
    });
});
