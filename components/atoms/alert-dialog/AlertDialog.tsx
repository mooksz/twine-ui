'use client';

import { AlertDialog as BaseAlertDialog } from '@base-ui/react/alert-dialog';
import css from './AlertDialog.module.scss';
import { useRef, useState, type ReactElement, type ReactNode } from 'react';
import { clsx } from 'clsx';
import type { DialogPopupProps, DialogSize } from '@/types/dialog';
import { useMergeRefs } from '@/hooks/use-merge-refs/use-merge-refs';
import { Button } from '../button/Button';
import { Heading } from '../heading/Heading';
import { Text } from '../text/Text';

type AlertDialogType = 'warning' | 'error';

type AlertDialogBaseUIProps = Pick<
    BaseAlertDialog.Root.Props,
    'open' | 'defaultOpen' | 'onOpenChange' | 'onOpenChangeComplete'
>;

type AlertDialogProps = AlertDialogBaseUIProps &
    DialogPopupProps & {
        size?: DialogSize;
        trigger?: ReactElement;
        type: AlertDialogType;
        title: ReactNode;
        description?: ReactNode;
        cancelLabel: string;
        confirmLabel: string;
        confirmLoading?: boolean;
        confirmLoadingLabel?: string;
        confirmDisabled?: boolean;
        /**
         * The dialog closes once this is done. Return `false` to keep it open, async or not, e.g. for an error you
         * handled yourself. An error you don't handle keeps it open too, and shows up in the console.
         */
        onConfirm: () => void | boolean | Promise<unknown>;
    };

const CONFIRM_VARIANTS = {
    warning: 'primary',
    error: 'destructive',
} as const;

export function AlertDialog(props: Readonly<AlertDialogProps>) {
    const {
        ref,
        open,
        defaultOpen,
        onOpenChange,
        onOpenChangeComplete,
        size = 'md',
        trigger,
        type,
        title,
        description,
        cancelLabel,
        confirmLabel,
        confirmLoading,
        confirmLoadingLabel,
        confirmDisabled,
        onConfirm,
        className,
        children,
        ...rest
    } = props;
    const cancelButtonRef = useRef<HTMLButtonElement>(null);
    const popupRef = useRef<HTMLDivElement>(null);
    const mergedPopupRef = useMergeRefs(popupRef, ref);
    const actionsRef = useRef<BaseAlertDialog.Root.Actions>(null);
    const [confirmPending, setConfirmPending] = useState(false);
    const loading = confirmPending || confirmLoading;

    function focusPopupWhenItOverflows() {
        const popup = popupRef.current;

        if (popup && popup.scrollHeight > popup.clientHeight) return popup;

        return cancelButtonRef.current;
    }

    function onOpenChangeAlertDialog(open: boolean, eventDetails: BaseAlertDialog.Root.ChangeEventDetails) {
        if (!open && loading && eventDetails.reason !== 'imperative-action') {
            eventDetails.cancel();
            return;
        }

        onOpenChange?.(open, eventDetails);
    }

    async function onClickConfirmButton() {
        const shouldClose = onConfirm();

        // Not async: close right away, unless it returned false.
        if (!(shouldClose instanceof Promise)) {
            if (shouldClose !== false) actionsRef.current?.close();
            return;
        }

        // Async: show the button as loading until it's done, then close, unless it returned false.
        setConfirmPending(true);

        try {
            const awaitedShouldClose = await shouldClose;

            if (awaitedShouldClose !== false) actionsRef.current?.close();
        } finally {
            // Also after an error, which skips the close above and goes on to the console.
            setConfirmPending(false);
        }
    }

    return (
        <BaseAlertDialog.Root
            open={open}
            defaultOpen={defaultOpen}
            onOpenChange={onOpenChangeAlertDialog}
            onOpenChangeComplete={onOpenChangeComplete}
            actionsRef={actionsRef}
        >
            {trigger && <BaseAlertDialog.Trigger render={trigger} />}
            <BaseAlertDialog.Portal>
                <BaseAlertDialog.Backdrop className={css.backdrop} />
                <BaseAlertDialog.Popup
                    ref={mergedPopupRef}
                    className={clsx(css.popup, css[`size-${size}`], className)}
                    initialFocus={focusPopupWhenItOverflows}
                    {...rest}
                >
                    <div className={css.content}>
                        <BaseAlertDialog.Title
                            render={
                                <Heading level={2} size={5}>
                                    {title}
                                </Heading>
                            }
                        />
                        {description && <BaseAlertDialog.Description render={<Text size="sm">{description}</Text>} />}
                        {children}
                        <div className={css.actions}>
                            <BaseAlertDialog.Close
                                ref={cancelButtonRef}
                                disabled={loading}
                                render={<Button variant="secondary">{cancelLabel}</Button>}
                            />
                            <Button
                                variant={CONFIRM_VARIANTS[type]}
                                loading={loading}
                                disabled={confirmDisabled}
                                onClick={onClickConfirmButton}
                            >
                                {loading ? (confirmLoadingLabel ?? confirmLabel) : confirmLabel}
                            </Button>
                        </div>
                    </div>
                </BaseAlertDialog.Popup>
            </BaseAlertDialog.Portal>
        </BaseAlertDialog.Root>
    );
}
