import { Toast } from '@base-ui/react/toast';
import css from './ToastProvider.module.scss';
import type { ReactNode } from 'react';
import { dictionary } from '@/dictionary/dictionary';
import { ToastList } from './toast-list/ToastList';

type ToastProviderBaseUIProps = Pick<Toast.Provider.Props, 'timeout' | 'limit'>;

type ToastProviderProps = ToastProviderBaseUIProps & {
    children: ReactNode;
};

export function ToastProvider(props: Readonly<ToastProviderProps>) {
    const { timeout, limit, children } = props;

    return (
        <Toast.Provider timeout={timeout} limit={limit}>
            {children}

            <Toast.Portal>
                <Toast.Viewport className={css.viewport} aria-label={dictionary('toast.notifications')}>
                    <ToastList />
                </Toast.Viewport>
            </Toast.Portal>
        </Toast.Provider>
    );
}
