import { clsx } from 'clsx';
import { renderElement, type RenderElementProps } from '@/utils/render-element';
import css from './Container.module.scss';

type ContainerProps = RenderElementProps<'div'>;

export function Container(props: Readonly<ContainerProps>) {
    const { className, ...rest } = props;

    return renderElement({ defaultTagName: 'div', props: { className: clsx(css.container, className), ...rest } });
}
