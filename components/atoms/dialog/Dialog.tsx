'use client';

import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import css from './Dialog.module.scss';
import { useRef, type ReactElement, type ReactNode } from 'react';
import { clsx } from 'clsx';
import type { DialogPopupProps, DialogSize } from '@/types/dialog';
import { useMergeRefs } from '@/hooks/use-merge-refs/use-merge-refs';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import { CloseButton } from '../close-button/CloseButton';
import { Heading } from '../heading/Heading';
import { Text } from '../text/Text';

type DialogBaseUIProps = Pick<
    BaseDialog.Root.Props,
    'open' | 'defaultOpen' | 'onOpenChange' | 'onOpenChangeComplete' | 'disablePointerDismissal'
>;

type DialogProps = DialogBaseUIProps &
    DialogPopupProps & {
        size?: DialogSize;
        trigger?: ReactElement;
        title: ReactNode;
        description?: ReactNode;
        actions?: ReactNode;
    };

export function Dialog(props: Readonly<DialogProps>) {
    const { t } = useDictionary();
    const {
        ref,
        open,
        defaultOpen,
        onOpenChange,
        onOpenChangeComplete,
        disablePointerDismissal,
        size = 'md',
        trigger,
        title,
        description,
        actions,
        className,
        children,
        ...rest
    } = props;

    const popupRef = useRef<HTMLDivElement>(null);
    const mergedPopupRef = useMergeRefs(popupRef, ref);

    function focusPopupWhenItOverflows() {
        const popup = popupRef.current;

        if (popup && popup.scrollHeight > popup.clientHeight) return popup;

        return true;
    }

    return (
        <BaseDialog.Root
            open={open}
            defaultOpen={defaultOpen}
            onOpenChange={onOpenChange}
            onOpenChangeComplete={onOpenChangeComplete}
            disablePointerDismissal={disablePointerDismissal}
        >
            {trigger && <BaseDialog.Trigger render={trigger} />}
            <BaseDialog.Portal>
                <BaseDialog.Backdrop className={css.backdrop} />
                <BaseDialog.Popup
                    ref={mergedPopupRef}
                    className={clsx(css.popup, css[`size-${size}`], className)}
                    initialFocus={focusPopupWhenItOverflows}
                    {...rest}
                >
                    <div className={css.content}>
                        <BaseDialog.Title
                            render={
                                <Heading level={2} size={5} noMarginBottom={!description && !children && !actions}>
                                    {title}
                                </Heading>
                            }
                        />
                        {description && <BaseDialog.Description render={<Text size="sm">{description}</Text>} />}
                        {children}
                        {actions && <div className={css.actions}>{actions}</div>}
                    </div>
                    <BaseDialog.Close render={<CloseButton aria-label={t('dialog.close')} className={css.close} />} />
                </BaseDialog.Popup>
            </BaseDialog.Portal>
        </BaseDialog.Root>
    );
}
