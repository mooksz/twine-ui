import type { Locale } from '@/types/locale';
import { getLocale } from '@/utils/get-locale';

/**
 * The language in which components format dates, numbers and lists. Like `getLocale`, a placeholder for a site in
 * several languages.
 *
 * It's a hook because a component needs one to read the current language, e.g. from the URL with `useParams`. So when
 * you add languages, you change it here and not in every component.
 *
 * Staying with one language: to remove this, replace `useLocale()` with `DEFAULT_LOCALE` in the components that call
 * it, and delete this folder.
 */
export function useLocale(): Locale {
    return getLocale();
}
