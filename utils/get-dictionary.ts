import { DICTIONARIES } from '@/dictionary/dictionaries';
import type { Locale } from '@/types/locale';
import { getLocale } from './get-locale';

/** The texts for the server, in the current locale's language unless you pass another: `const { t } = getDictionary()`. */
export function getDictionary(locale: Locale = getLocale()) {
    return DICTIONARIES[locale];
}
