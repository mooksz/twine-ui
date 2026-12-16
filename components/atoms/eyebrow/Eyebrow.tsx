import type { ComponentProps, ReactNode } from 'react';
import css from './Eyebrow.module.scss';
import { clsx } from 'clsx';

export type EyebrowProps = ComponentProps<'p'> & {
    noMarginBottom?: boolean;
    children: ReactNode;
};

export function Eyebrow(props: Readonly<EyebrowProps>) {
    const { noMarginBottom, className, ...rest } = props;

    return <p className={clsx(css.eyebrow, noMarginBottom && css['no-margin-bottom'], className)} {...rest} />;
}
