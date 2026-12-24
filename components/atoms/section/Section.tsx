import type { ComponentProps } from 'react';
import css from './Section.module.scss';
import { clsx } from 'clsx';
import type { WithoutStyle } from '@/types/without-style';

export type SectionProps = WithoutStyle<ComponentProps<'section'>> & {
    noPaddingTop?: boolean;
};

export function Section(props: Readonly<SectionProps>) {
    const { noPaddingTop, className, ...rest } = props;

    return <section className={clsx(css.section, noPaddingTop && css['no-padding-top'], className)} {...rest} />;
}
