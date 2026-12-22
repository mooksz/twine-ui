import { useRender } from '@base-ui/react/use-render';
import { clsx } from 'clsx';
import type { UseRenderProps } from '@/types/use-render-props';
import css from './Text.module.scss';

export type TextProps = UseRenderProps<'p'> & {
    size?: 'lg' | 'md' | 'sm';
    muted?: boolean;
    noMarginBottom?: boolean;
};

export function Text(props: Readonly<TextProps>) {
    const { size = 'md', muted, noMarginBottom, render, className, ...rest } = props;
    const { children } = rest;
    // A render element's content is only known once React renders it, so an empty one is hidden by :empty.
    const hasNoChildren =
        children === undefined ||
        children === null ||
        typeof children === 'boolean' ||
        children === '' ||
        (Array.isArray(children) && children.length === 0);

    return useRender({
        defaultTagName: 'p',
        enabled: Boolean(render) || !hasNoChildren,
        render,
        props: {
            className: clsx(
                css.text,
                css[`size-${size}`],
                muted && css.muted,
                noMarginBottom && css['no-margin-bottom'],
                className,
            ),
            ...rest,
        },
    });
}
