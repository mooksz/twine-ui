import { DEFAULT_LOCALE } from '@consts/locales';
import type { Locale } from '@/types/locale';

export function getLocale(): Locale {
    return DEFAULT_LOCALE;
}
