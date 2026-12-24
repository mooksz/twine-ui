import type { Locale } from '@/types/locale';

class HydrationSafeDateTimeFormat extends Intl.DateTimeFormat {
    // Node puts thin spaces (U+2009) around the dash and Chrome normal ones, which breaks hydration.
    formatRange(startDate: Date, endDate: Date) {
        return super.formatRange(startDate, endDate).replaceAll('\u2009', ' ');
    }
}

export function longDateFormatter(locale: Locale) {
    return new HydrationSafeDateTimeFormat(locale, { dateStyle: 'long' });
}
