'use client';

import type { Locale } from '@/types/locale';
import { getLocale } from '@/utils/get-locale';

/**
 * A placeholder hook to get the current locale in components. Until the site has several languages, it always gives
 * the default one. To add languages, see Docs/Localization in Storybook.
 *
 * Don't need it? Use a hardcoded locale or LOCALE const in all places where this util was used.
 */
export function useLocale(): Locale {
    return getLocale();
}
