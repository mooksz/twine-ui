import { DEFAULT_LOCALE } from '@consts/locales';
import type { Locale } from '@/types/locale';

/**
 * A placeholder function to get the current locale on the server, e.g. for `<html lang>`. Until the site has several
 * languages, it always gives the default one. To add languages, see Docs/Localization in Storybook.
 *
 * Don't need it? Use `DEFAULT_LOCALE` in `app/layout.tsx` and `useLocale`, and delete this file and its specs.
 */
export function getLocale(): Locale {
    return DEFAULT_LOCALE;
}
