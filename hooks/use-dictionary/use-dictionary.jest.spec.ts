// Generated from use-dictionary.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { renderHook } from '@testing-library/react';
import { useDictionary } from './use-dictionary';

describe('useDictionary', () => {
    it("gives the messages in the current locale's language", () => {
        const { result } = renderHook(() => useDictionary());

        expect(result.current.t('table.selectedCount', { count: 2 })).toBe('2 selected');
    });
});
