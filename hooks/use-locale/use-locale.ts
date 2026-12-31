import { DEFAULT_LOCALE } from '@consts/locales';
import type { Locale } from '@/types/locale';

export function useLocale(): Locale {
    return DEFAULT_LOCALE;
}
