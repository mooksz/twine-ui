// Generated from use-scroll-lock.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from '@jest/globals';
import { useScrollLock } from './use-scroll-lock';

describe('useScrollLock', () => {
    afterEach(() => {
        document.documentElement.style.overflow = '';
    });

    it('locks the page scroll while locked', () => {
        renderHook(() => useScrollLock(true));

        expect(document.documentElement).toHaveStyle({ overflow: 'hidden' });
    });

    it('leaves the page scroll alone while unlocked', () => {
        renderHook(() => useScrollLock(false));

        expect(document.documentElement).not.toHaveStyle({ overflow: 'hidden' });
    });

    it('restores the previous overflow once unlocked', () => {
        document.documentElement.style.overflow = 'clip';
        const { rerender } = renderHook(({ locked }) => useScrollLock(locked), { initialProps: { locked: true } });

        rerender({ locked: false });

        expect(document.documentElement).toHaveStyle({ overflow: 'clip' });
    });
});
