import type { Locale } from '@/types/locale';

export function numberFormatter(locale: Locale) {
    return new Intl.NumberFormat(locale);
}
