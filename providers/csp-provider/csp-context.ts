'use client';

import { createContext } from 'react';

type CSPContextValue = {
    nonce?: string;
};

export const CSPContext = createContext<CSPContextValue>({});
CSPContext.displayName = 'CSPContext';
