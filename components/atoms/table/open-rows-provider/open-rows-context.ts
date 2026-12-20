'use client';

import { createContext } from 'react';

type OpenRowsContextValue = {
    openRowKeys: string[];
    toggleRow: (rowKey: string) => void;
};

export const OpenRowsContext = createContext<OpenRowsContextValue | null>(null);
OpenRowsContext.displayName = 'OpenRowsContext';
