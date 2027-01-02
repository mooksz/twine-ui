import type { Locale } from '@/types/locale';
import { createDictionary } from './dictionary';
import { MESSAGES as EN_MESSAGES } from './en/messages';

// The English messages decide which keys there are: TypeScript reports one that another language doesn't have.
type Messages = typeof EN_MESSAGES;

export type Dictionary = { t: ReturnType<typeof createDictionary<Messages>> };

export const DICTIONARIES: Record<Locale, Dictionary> = {
    en: { t: createDictionary<Messages>(EN_MESSAGES) },
};
