import { renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useTableSort } from './use-table-sort';

const router = vi.hoisted(() => ({ replace: vi.fn() }));

vi.mock('next/navigation', () => ({ useRouter: () => router }));

describe('useTableSort', () => {
    afterEach(() => {
        router.replace.mockClear();
    });

    it('only calls onSort without urlState, and leaves the URL alone', () => {
        window.history.replaceState(null, '', '/people');

        const onSort = vi.fn();
        const { result } = renderHook(() => useTableSort({ onSort }));

        result.current.sort({ sortKey: 'name', direction: 'ascending' });

        expect(onSort).toHaveBeenCalledWith({ sortKey: 'name', direction: 'ascending' });
        expect(window.location.search).toBe('');
        expect(router.replace).not.toHaveBeenCalled();
    });

    it('replaces the sort that is already in the URL', () => {
        window.history.replaceState(null, '', '/people?sortBy=age&sortDirection=descending');

        const { result } = renderHook(() => useTableSort({ urlState: true }));

        result.current.sort({ sortKey: 'name', direction: 'ascending' });

        expect(window.location.search).toBe('?sortBy=name&sortDirection=ascending');
    });
});
