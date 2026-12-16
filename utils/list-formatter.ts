import type { Locale } from '@/types/locale';

export function listFormatter(locale: Locale) {
    return new Intl.ListFormat(locale, { type: 'conjunction' });
}
