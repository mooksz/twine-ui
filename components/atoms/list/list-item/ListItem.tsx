'use client';

import { type ComponentProps, type ReactNode, use } from 'react';
import css from './ListItem.module.scss';
import { clsx } from 'clsx';
import { Check } from 'lucide-react';
import type { WithoutStyle } from '@/types/without-style';
import { ListContext } from '../list-context';

export type ListItemProps = WithoutStyle<ComponentProps<'li'>> & {
    children: ReactNode;
};

export function ListItem(props: Readonly<ListItemProps>) {
    const { className, children, ...rest } = props;
    const { hasCheck } = use(ListContext);

    return (
        <li className={clsx(css['list-item'], hasCheck && css.check, className)} {...rest}>
            {hasCheck && <Check className={css['check-icon']} />}
            {children}
        </li>
    );
}
