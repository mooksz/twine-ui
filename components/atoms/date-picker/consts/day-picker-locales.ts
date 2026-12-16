import type { DayPickerLocale } from 'react-day-picker';
import { enUS } from 'react-day-picker/locale/en-US';
import type { Locale } from '@/types/locale';

export const DAY_PICKER_LOCALES: Record<Locale, DayPickerLocale> = { en: enUS };
