import type { ComponentProps, ReactNode } from 'react';
import css from './FieldDescription.module.scss';
import { clsx } from 'clsx';
import type { WithoutStyle } from '@/types/without-style';

export type FieldDescriptionProps = WithoutStyle<ComponentProps<'p'>> & {
    align?: 'start' | 'center' | 'end';
    children: ReactNode;
};

export function FieldDescription(props: Readonly<FieldDescriptionProps>) {
    const { align = 'start', children, className, ...rest } = props;

    return (
        <p className={clsx(css['field-description'], css[align], className)} {...rest}>
            {children}
        </p>
    );
}
