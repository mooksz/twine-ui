'use client';

import { DICTIONARIES } from '@/dictionary/dictionaries';
import { useLocale } from '@/hooks/use-locale/use-locale';

/** The texts in the current locale's language, for components: `const { t } = useDictionary()`. */
export function useDictionary() {
    const locale = useLocale();

    return DICTIONARIES[locale];
}
