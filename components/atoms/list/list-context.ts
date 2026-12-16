'use client';

import { createContext } from 'react';

type ListContextValue = {
    hasCheck?: boolean;
};

export const ListContext = createContext<ListContextValue>({});
