import type { Locale } from '@/types/locale';
import { createDictionary } from './create-dictionary';
import { EN_DICTIONARY } from './en/en-dictionary';

// The English messages decide which keys there are: TypeScript reports one that another language doesn't have.
type Messages = typeof EN_DICTIONARY;

type Dictionary = { t: ReturnType<typeof createDictionary<Messages>> };

export const DICTIONARIES: Record<Locale, Dictionary> = {
    en: { t: createDictionary<Messages>(EN_DICTIONARY) },
};
