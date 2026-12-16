import { clsx } from 'clsx';
import { renderElement, type RenderElementProps } from '@/utils/render-element';
import css from './Text.module.scss';

export type TextProps = RenderElementProps<'p'> & {
    size?: 'lg' | 'md' | 'sm';
    muted?: boolean;
    noMarginBottom?: boolean;
};

export function Text(props: Readonly<TextProps>) {
    const { size = 'md', muted, noMarginBottom, className, ...rest } = props;
    const { render, children } = rest;
    // A render element's content is only known once React renders it, so an empty one is hidden by :empty.
    const hasNoChildren =
        children === undefined ||
        children === null ||
        typeof children === 'boolean' ||
        children === '' ||
        (Array.isArray(children) && children.length === 0);

    if (!render && hasNoChildren) return null;

    return renderElement({
        defaultTagName: 'p',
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
