import { useRender } from '@base-ui/react/use-render';
import { clsx } from 'clsx';
import type { WithoutStyle } from '@/types/without-style';
import css from './Surface.module.scss';

export type SurfaceProps = WithoutStyle<useRender.ComponentProps<'div'>> & {
    padding?: 'sm' | 'md' | 'lg' | 'none';
};

export function Surface(props: Readonly<SurfaceProps>) {
    const { padding = 'md', render, className, ...rest } = props;

    return useRender({
        defaultTagName: 'div',
        render,
        props: { className: clsx(css.surface, css[`padding-${padding}`], className), ...rest },
    });
}
