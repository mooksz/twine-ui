// Generated from use-locale.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { renderHook } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { useLocale } from './use-locale';

describe('useLocale', () => {
    it('returns the current locale', () => {
        const { result } = renderHook(() => useLocale());

        expect(result.current).toBe('en');
    });
});
