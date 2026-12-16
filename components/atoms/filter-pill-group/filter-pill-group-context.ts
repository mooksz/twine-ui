'use client';

import { createContext } from 'react';

export type CountLabel = string | ((count: number) => string);

type FilterPillGroupContextValue = {
    countLabel?: CountLabel;
};

export const FilterPillGroupContext = createContext<FilterPillGroupContextValue>({});
