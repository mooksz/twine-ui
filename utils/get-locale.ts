import { DEFAULT_LOCALE } from '@consts/locales';
import type { Locale } from '@/types/locale';

/**
 * A placeholder for a site in several languages: for now, it always gives the default one.
 *
 * - Adding languages: `useLocale` and `<html lang>` in `app/layout.tsx` then each read the current one, e.g. from
 *   `/en` in the URL.
 * - Staying with one language: to remove this, use `DEFAULT_LOCALE` in those two places and delete this file and its
 *   specs.
 */
export function getLocale(): Locale {
    return DEFAULT_LOCALE;
}
