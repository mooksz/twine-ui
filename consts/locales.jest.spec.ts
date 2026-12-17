// Generated from locales.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { describe, expect, it } from '@jest/globals';
import { DEFAULT_LOCALE, LOCALES } from './locales';

describe('LOCALES', () => {
    it('holds the default locale', () => {
        expect(LOCALES).toContain(DEFAULT_LOCALE);
    });
});
