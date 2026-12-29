import { Toast, type ToastManagerAddOptions } from '@base-ui/react/toast';
import type { ReactNode } from 'react';

export type ToastType = 'info' | 'warning' | 'success' | 'error';

type ShowToastBaseUIOptions = Pick<
    ToastManagerAddOptions<object>,
    'id' | 'timeout' | 'priority' | 'onClose' | 'onRemove'
>;

export type ShowToastOptions = ShowToastBaseUIOptions & {
    type: ToastType;
    title: ReactNode;
    description?: ReactNode;
};

export function useToast() {
    const toastManager = Toast.useToastManager();

    /**
     * Shows a toast. A screen reader announces an error right away; every other type waits until it has finished
     * speaking. `priority` changes that.
     */
    function showToast(options: ShowToastOptions) {
        const { type, priority } = options;

        const defaultPriority = type === 'error' ? 'high' : 'low';

        toastManager.add({ ...options, priority: priority ?? defaultPriority });
    }

    return { showToast };
}
