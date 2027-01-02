import type { Locale } from '@/types/locale';
import { getLocale } from '@/utils/get-locale';

/**
 * A placeholder hook to get the current locale in components. Until the site has several languages, it always gives
 * the default one. To add languages, see Docs/Localization in Storybook.
 *
 * Don't need it? Use a hardcoded locale or `DEFAULT_LOCALE` in every place that calls this hook.
 */
export function useLocale(): Locale {
    return getLocale();
}
