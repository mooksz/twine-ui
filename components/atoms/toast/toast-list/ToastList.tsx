'use client';

import { Toast } from '@base-ui/react/toast';
import css from './ToastList.module.scss';
import { clsx } from 'clsx';
import { CircleAlert, CircleCheckBig, Info, TriangleAlert } from 'lucide-react';
import type { ToastType } from '@/hooks/use-toast/use-toast';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import { CloseButton } from '../../close-button/CloseButton';
import { Heading } from '../../heading/Heading';
import { Text } from '../../text/Text';

const ICONS = {
    info: Info,
    warning: TriangleAlert,
    success: CircleCheckBig,
    error: CircleAlert,
};

export function ToastList() {
    const { t } = useDictionary();
    const { toasts } = Toast.useToastManager();

    return toasts.map(toast => {
        const { id, type, title, description } = toast;
        // Base UI types it as any string: a toast without one of our types gets no icon and no colour.
        const toastType = type as ToastType | undefined;
        const Icon = toastType && ICONS[toastType];

        return (
            <Toast.Root key={id} toast={toast} className={clsx(css.toast, toastType && css[toastType])}>
                {Icon && <Icon className={css.icon} />}
                <div className={css.content}>
                    <Toast.Title
                        render={
                            <Heading level={2} size={5} noMarginBottom={!description}>
                                {title}
                            </Heading>
                        }
                    />
                    {description && <Toast.Description render={<Text muted>{description}</Text>} />}
                </div>
                <Toast.Close render={<CloseButton aria-label={t('toast.close')} className={css.close} />} />
            </Toast.Root>
        );
    });
}
