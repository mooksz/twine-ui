'use client';

import css from './Alert.module.scss';
import type { ComponentProps, ReactNode } from 'react';
import { clsx } from 'clsx';
import { CircleAlert, CircleCheckBig, Info, TriangleAlert } from 'lucide-react';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import { CloseButton } from '../close-button/CloseButton';
import { Heading, type HeadingProps } from '../heading/Heading';
import { Text } from '../text/Text';
import type { OmitStrict } from '@/types/omit-strict';

type AlertType = 'info' | 'warning' | 'success' | 'error';

type DescriptionAlertProps = {
    description: ReactNode;
    children?: never;
};

type ChildrenAlertProps = {
    children: ReactNode;
    description?: never;
};

type AlertContentProps = DescriptionAlertProps | ChildrenAlertProps;

type AlertProps = OmitStrict<Omit<ComponentProps<'div'>, 'title' | 'children'>, 'role'> & {
    type?: AlertType;
    title: ReactNode;
    titleLevel?: HeadingProps['level'];
    onClose?: () => void;
} & AlertContentProps;

const ICONS = {
    info: Info,
    warning: TriangleAlert,
    success: CircleCheckBig,
    error: CircleAlert,
};

const ROLES = {
    info: 'status',
    warning: 'alert',
    success: 'status',
    error: 'alert',
};

export function Alert(props: Readonly<AlertProps>) {
    const { t } = useDictionary();
    const { type = 'info', title, titleLevel = 2, description, children, onClose, className, ...rest } = props;
    const Icon = ICONS[type];

    return (
        <div role={ROLES[type]} className={clsx(css.alert, css[type], className)} {...rest}>
            <Icon className={css.icon} />

            <div className={css.content}>
                <Heading level={titleLevel} size={5}>
                    {title}
                </Heading>
                {description && <Text muted>{description}</Text>}
                {children}
            </div>

            {onClose && <CloseButton aria-label={t('alert.close')} className={css.close} onClick={onClose} />}
        </div>
    );
}
