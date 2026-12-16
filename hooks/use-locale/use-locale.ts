import type { Locale } from '@/types/locale';
import { getLocale } from '@/utils/get-locale';

export function useLocale(): Locale {
    return getLocale();
}
