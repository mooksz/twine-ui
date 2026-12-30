'use client';

import { createContext } from 'react';

type FilterPillGroupContextValue = {
    countLabel?: (state: { count: number }) => string;
};

export const FilterPillGroupContext = createContext<FilterPillGroupContextValue>({});
