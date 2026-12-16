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

    function showToast(options: ShowToastOptions) {
        toastManager.add(options);
    }

    return { showToast };
}
