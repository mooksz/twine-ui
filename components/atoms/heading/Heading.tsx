import type { ComponentProps, ReactNode } from 'react';
import css from './Heading.module.scss';
import { clsx } from 'clsx';
import type { WithoutStyle } from '@/types/without-style';

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export type HeadingProps = WithoutStyle<ComponentProps<'h1'>> & {
    level: HeadingLevel;
    size?: HeadingLevel;
    noMarginBottom?: boolean;
    children: ReactNode;
};

export function Heading(props: Readonly<HeadingProps>) {
    const { level, size = level, noMarginBottom, className, ...rest } = props;

    const Element = `h${level}` as const;

    return (
        <Element
            className={clsx(css.heading, css[`size-${size}`], noMarginBottom && css['no-margin-bottom'], className)}
            {...rest}
        />
    );
}
