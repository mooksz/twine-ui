'use client';

import { createContext } from 'react';

type ControlErrorContextValue = {
    controlError?: string;
    setControlError?: (error: string | undefined) => void;
};

export const ControlErrorContext = createContext<ControlErrorContextValue>({});
