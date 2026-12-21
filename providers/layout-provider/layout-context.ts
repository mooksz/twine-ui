'use client';

import { createContext } from 'react';

type LayoutContextValue = {
    mobileNavigationOpen: boolean;
    setMobileNavigationOpen: (open: boolean) => void;
};

export const LayoutContext = createContext<LayoutContextValue | undefined>(undefined);
LayoutContext.displayName = 'LayoutContext';
