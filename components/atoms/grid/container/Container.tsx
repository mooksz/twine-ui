import { useRender } from '@base-ui/react/use-render';
import { clsx } from 'clsx';
import type { WithoutStyle } from '@/types/without-style';
import css from './Container.module.scss';

type ContainerProps = WithoutStyle<useRender.ComponentProps<'div'>>;

export function Container(props: Readonly<ContainerProps>) {
    const { render, className, ...rest } = props;

    return useRender({ defaultTagName: 'div', render, props: { className: clsx(css.container, className), ...rest } });
}
