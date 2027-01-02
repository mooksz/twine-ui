'use client';

import { Drawer as BaseDrawer } from '@base-ui/react/drawer';
import css from './Drawer.module.scss';
import type { ReactElement, ReactNode } from 'react';
import { clsx } from 'clsx';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import type { DialogPopupProps } from '@/types/dialog';
import { CloseButton } from '../close-button/CloseButton';
import { Heading } from '../heading/Heading';
import { Text } from '../text/Text';

type DrawerSide = 'left' | 'right' | 'top' | 'bottom';

const SWIPE_DIRECTION = {
    left: 'left',
    right: 'right',
    top: 'up',
    bottom: 'down',
} satisfies Record<DrawerSide, BaseDrawer.Root.Props['swipeDirection']>;

type DrawerBaseUIProps = Pick<
    BaseDrawer.Root.Props,
    'open' | 'defaultOpen' | 'onOpenChange' | 'onOpenChangeComplete' | 'disablePointerDismissal'
>;

type DrawerProps = DrawerBaseUIProps &
    DialogPopupProps & {
        side?: DrawerSide;
        trigger?: ReactElement;
        title: ReactNode;
        titleSrOnly?: boolean;
        description?: ReactNode;
        closeLabel?: string;
    };

export function Drawer(props: Readonly<DrawerProps>) {
    const { t } = useDictionary();
    const {
        open,
        defaultOpen,
        onOpenChange,
        onOpenChangeComplete,
        disablePointerDismissal,
        side = 'right',
        trigger,
        title,
        titleSrOnly,
        description,
        closeLabel = t('drawer.close'),
        className,
        children,
        ...rest
    } = props;

    return (
        <BaseDrawer.Root
            open={open}
            defaultOpen={defaultOpen}
            onOpenChange={onOpenChange}
            onOpenChangeComplete={onOpenChangeComplete}
            disablePointerDismissal={disablePointerDismissal}
            swipeDirection={SWIPE_DIRECTION[side]}
        >
            {trigger && <BaseDrawer.Trigger render={trigger} />}
            <BaseDrawer.Portal>
                <BaseDrawer.Backdrop className={css.backdrop} />
                <BaseDrawer.Viewport>
                    <BaseDrawer.Popup className={clsx(css.popup, css[side], className)} {...rest}>
                        <div className={css.header}>
                            <BaseDrawer.Title
                                render={
                                    <Heading
                                        level={2}
                                        size={5}
                                        noMarginBottom
                                        className={clsx(titleSrOnly && 'sr-only')}
                                    >
                                        {title}
                                    </Heading>
                                }
                            />
                            <BaseDrawer.Close render={<CloseButton aria-label={closeLabel} className={css.close} />} />
                        </div>
                        {description && <BaseDrawer.Description render={<Text size="sm">{description}</Text>} />}
                        <BaseDrawer.Content className={css.content}>{children}</BaseDrawer.Content>
                    </BaseDrawer.Popup>
                </BaseDrawer.Viewport>
            </BaseDrawer.Portal>
        </BaseDrawer.Root>
    );
}
