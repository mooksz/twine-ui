'use client';

import { createContext } from 'react';

type CollapsibleRowsContextValue = {
    openRowKeys: string[];
    toggleRow: (rowKey: string) => void;
};

export const CollapsibleRowsContext = createContext<CollapsibleRowsContextValue | null>(null);
CollapsibleRowsContext.displayName = 'CollapsibleRowsContext';
