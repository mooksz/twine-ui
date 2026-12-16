import type { ComponentProps, ReactNode } from 'react';
import css from './Badge.module.scss';
import { clsx } from 'clsx';

export type BadgeProps = ComponentProps<'span'> & {
    children: ReactNode;
};

export function Badge(props: Readonly<BadgeProps>) {
    const { className, ...rest } = props;

    return <span className={clsx(css.badge, className)} {...rest} />;
}
