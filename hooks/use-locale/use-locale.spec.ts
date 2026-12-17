import { renderHook } from '@testing-library/react';
import { useLocale } from './use-locale';

describe('useLocale', () => {
    it('returns the current locale', () => {
        const { result } = renderHook(() => useLocale());

        expect(result.current).toBe('en');
    });
});
