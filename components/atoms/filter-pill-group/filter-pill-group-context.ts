'use client';

import { createContext } from 'react';

export type FilterPillGroupCountLabelState = { count: number };

type FilterPillGroupContextValue = {
    countLabel?: (state: FilterPillGroupCountLabelState) => string;
};

export const FilterPillGroupContext = createContext<FilterPillGroupContextValue>({});
