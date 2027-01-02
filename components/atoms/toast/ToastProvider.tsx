'use client';

import { Toast } from '@base-ui/react/toast';
import css from './ToastProvider.module.scss';
import type { ReactNode } from 'react';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import { ToastList } from './toast-list/ToastList';

type ToastProviderBaseUIProps = Pick<Toast.Provider.Props, 'timeout' | 'limit'>;

type ToastProviderProps = ToastProviderBaseUIProps & {
    children: ReactNode;
};

export function ToastProvider(props: Readonly<ToastProviderProps>) {
    const { t } = useDictionary();
    const { timeout, limit, children } = props;

    return (
        <Toast.Provider timeout={timeout} limit={limit}>
            {children}

            <Toast.Portal>
                <Toast.Viewport className={css.viewport} aria-label={t('toast.notifications')}>
                    <ToastList />
                </Toast.Viewport>
            </Toast.Portal>
        </Toast.Provider>
    );
}
