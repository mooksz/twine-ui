import { DEFAULT_LOCALE } from '@consts/locales';
import type { Locale } from '@/types/locale';

/**
 * A placeholder function to get the current locale on the server, e.g. for `<html lang>`. Until the site has several
 * languages, it always gives the default one. To add languages, see Docs/Localization in Storybook.
 *
 * Don't need it? Use a hardcoded locale or LOCALE const in `app/layout.tsx`. And update `useLocale`.
 */
export function getLocale(): Locale {
    return DEFAULT_LOCALE;
}
