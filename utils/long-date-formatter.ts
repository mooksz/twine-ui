import type { Locale } from '@/types/locale';

export function longDateFormatter(locale: Locale) {
    return new Intl.DateTimeFormat(locale, { dateStyle: 'long' });
}
