import type { Locale } from '@/types/locale';
import { getLocale } from '@/utils/get-locale';

/**
 * A placeholder hook to get the current locale in components. Until the site has several languages, it always gives
 * the default one. To add languages, see Docs/Localization in Storybook.
 *
 * It's a hook because a component needs one to read the current locale, e.g. from the URL. So with several languages,
 * only this hook changes, not the components that use it.
 *
 * Don't need it? Use `DEFAULT_LOCALE` in the components that call it, and delete this folder.
 */
export function useLocale(): Locale {
    return getLocale();
}
