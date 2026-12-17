// Generated from to-iso-date.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { describe, expect, it } from '@jest/globals';
import { toIsoDate } from './to-iso-date';

describe('toIsoDate', () => {
    it('writes the date as year-month-day', () => {
        expect(toIsoDate(new Date(2030, 10, 25))).toBe('2030-11-25');
    });

    it('pads a single-digit month and day with a zero', () => {
        expect(toIsoDate(new Date(2030, 0, 5))).toBe('2030-01-05');
    });

    it('uses the local date, not the UTC one', () => {
        expect(toIsoDate(new Date(2030, 5, 15, 0, 30))).toBe('2030-06-15');
    });
});
