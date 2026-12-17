// Generated from get-locale.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { describe, expect, it } from '@jest/globals';
import { getLocale } from './get-locale';

describe('getLocale', () => {
    it('returns the default locale', () => {
        expect(getLocale()).toBe('en');
    });
});
