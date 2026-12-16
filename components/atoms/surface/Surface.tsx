import { clsx } from 'clsx';
import { renderElement, type RenderElementProps } from '@/utils/render-element';
import css from './Surface.module.scss';

export type SurfaceProps = RenderElementProps<'div'> & {
    padding?: 'sm' | 'md' | 'lg' | 'none';
};

export function Surface(props: Readonly<SurfaceProps>) {
    const { padding = 'md', className, ...rest } = props;

    return renderElement({
        defaultTagName: 'div',
        props: { className: clsx(css.surface, css[`padding-${padding}`], className), ...rest },
    });
}
