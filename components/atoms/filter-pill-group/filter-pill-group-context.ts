'use client';

import { createContext } from 'react';

export type FilterPillCountLabelState = { count: number };

type FilterPillGroupContextValue = {
    countLabel?: (state: FilterPillCountLabelState) => string;
};

export const FilterPillGroupContext = createContext<FilterPillGroupContextValue>({});
