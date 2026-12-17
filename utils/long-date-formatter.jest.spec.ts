// Generated from long-date-formatter.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { describe, expect, it } from '@jest/globals';
import { longDateFormatter } from './long-date-formatter';

describe('longDateFormatter', () => {
    it('formats a date in full in the locale', () => {
        expect(longDateFormatter('en').format(new Date(2030, 5, 15))).toBe('June 15, 2030');
    });

    it('formats a range within a month in the locale', () => {
        expect(longDateFormatter('en').formatRange(new Date(2030, 5, 10), new Date(2030, 5, 20))).toBe(
            'June 10\u2009–\u200920, 2030',
        );
    });
});
