import { describe, expect, it } from 'vitest';
import { getLocale } from './get-locale';

describe('getLocale', () => {
    it('returns the default locale', () => {
        expect(getLocale()).toBe('en');
    });
});
