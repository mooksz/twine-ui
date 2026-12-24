import type { Locale } from '@/types/locale';

export function longDateFormatter(locale: Locale) {
    const formatter = new Intl.DateTimeFormat(locale, { dateStyle: 'long' });

    return {
        format: (date: Date) => formatter.format(date),
        // Node puts thin spaces (U+2009) around the dash and Chrome normal ones, which breaks hydration.
        formatRange: (from: Date, to: Date) => formatter.formatRange(from, to).replaceAll('\u2009', ' '),
    };
}
