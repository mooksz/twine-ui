import type { ComponentProps, ReactNode } from 'react';
import css from './Badge.module.scss';
import { clsx } from 'clsx';
import type { WithoutStyle } from '@/types/without-style';

export type BadgeProps = WithoutStyle<ComponentProps<'span'>> & {
    children: ReactNode;
};

export function Badge(props: Readonly<BadgeProps>) {
    const { className, ...rest } = props;

    return <span className={clsx(css.badge, className)} {...rest} />;
}
