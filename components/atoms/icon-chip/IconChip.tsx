import type { ComponentProps } from 'react';
import type { LucideIcon } from 'lucide-react';
import css from './IconChip.module.scss';
import { clsx } from 'clsx';
import type { OmitStrict } from '@/types/omit-strict';

export type IconChipProps = OmitStrict<ComponentProps<'div'>, 'children'> & {
    icon: LucideIcon;
};

export function IconChip(props: Readonly<IconChipProps>) {
    const { icon: Icon, className, ...rest } = props;

    return (
        <div className={clsx(css['icon-chip'], className)} {...rest}>
            <Icon className={css.icon} />
        </div>
    );
}
