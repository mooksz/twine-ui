import type { ComponentProps, ReactNode } from 'react';
import css from './Blockquote.module.scss';
import { clsx } from 'clsx';
import type { WithoutStyle } from '@/types/without-style';

export type BlockquoteProps = WithoutStyle<ComponentProps<'figure'>> & {
    cite?: string;
    attribution?: ReactNode;
    noMarginBottom?: boolean;
    children: ReactNode;
};

export function Blockquote(props: Readonly<BlockquoteProps>) {
    const { cite, attribution, noMarginBottom, children, className, ...rest } = props;

    return (
        <figure className={clsx(css.blockquote, noMarginBottom && css['no-margin-bottom'], className)} {...rest}>
            <blockquote cite={cite} className={css.quote}>
                {children}
            </blockquote>

            {attribution && <figcaption className={css.attribution}>{attribution}</figcaption>}
        </figure>
    );
}
