import type { ComponentProps, ReactNode } from 'react';
import css from './FieldDescription.module.scss';
import { clsx } from 'clsx';

export type FieldDescriptionProps = ComponentProps<'p'> & {
    small?: boolean;
    align?: 'start' | 'center' | 'end';
    children: ReactNode;
};

export function FieldDescription(props: Readonly<FieldDescriptionProps>) {
    const { small, align = 'start', children, className, ...rest } = props;

    return (
        <p className={clsx(css['field-description'], small && css['small'], css[align], className)} {...rest}>
            {children}
        </p>
    );
}
