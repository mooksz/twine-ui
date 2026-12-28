'use client';

import { createContext } from 'react';
import type { CountLabel } from '@/types/count-label';

type FilterPillGroupContextValue = {
    countLabel?: string | CountLabel;
};

export const FilterPillGroupContext = createContext<FilterPillGroupContextValue>({});
