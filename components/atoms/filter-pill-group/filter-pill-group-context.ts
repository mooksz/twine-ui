'use client';

import { createContext } from 'react';

export type FilterPillCountLabel = string | ((count: number) => string);

type FilterPillGroupContextValue = {
    countLabel?: FilterPillCountLabel;
};

export const FilterPillGroupContext = createContext<FilterPillGroupContextValue>({});
