// Generated from long-date-formatter.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import type { Locale } from '@/types/locale';
import { longDateFormatter } from './long-date-formatter';

describe('longDateFormatter', () => {
    it('formats a date in full in the locale', () => {
        expect(longDateFormatter('en').format(new Date(2030, 5, 15))).toBe('June 15, 2030');
    });

    it('formats a range within a month in the locale', () => {
        expect(longDateFormatter('en').formatRange(new Date(2030, 5, 10), new Date(2030, 5, 20))).toBe(
            'June 10 – 20, 2030',
        );
    });

    it('formats a range across months in Dutch with normal spaces', () => {
        expect(longDateFormatter('nl' as Locale).formatRange(new Date(2030, 5, 15), new Date(2030, 6, 2))).toBe(
            '15 juni – 2 juli 2030',
        );
    });

    it('keeps the non-breaking space before a Ukrainian dash', () => {
        expect(longDateFormatter('uk' as Locale).formatRange(new Date(2030, 5, 15), new Date(2030, 6, 2))).toBe(
            '15 червня\u00a0— 2 липня 2030 р.',
        );
    });
});
