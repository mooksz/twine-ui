'use client';

import { createContext } from 'react';

export type ControlError = {
    /** The control's own id, so one control doesn't clear the error of another in the same field. */
    id: string;
    error: string | undefined;
};

type ControlErrorContextValue = {
    controlErrors?: string[];
    setControlError?: (controlError: ControlError) => void;
};

export const ControlErrorContext = createContext<ControlErrorContextValue>({});
