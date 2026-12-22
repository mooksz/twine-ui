import { useId, type ComponentProps, type CSSProperties } from 'react';
import { clsx } from 'clsx';
import css from './Skeleton.module.scss';
import { Style } from '../style/Style';

type SkeletonProps = Omit<ComponentProps<'span'>, 'children' | 'aria-hidden'> & {
    /** `text` takes one line of the Text it's in, `rectangle` stands in for an image or block, `circle` for an avatar. */
    shape?: 'text' | 'rectangle' | 'circle';
    /** Any CSS width. By default a text line and a rectangle are as wide as the space they're in. */
    width?: CSSProperties['width'];
    /** Any CSS height. A rectangle has none of its own; a circle needs only its width or its height. */
    height?: CSSProperties['height'];
    'aria-hidden'?: never;
};

/** Hidden from screen readers: the region it's in says that it's loading, e.g. with `aria-busy`. */
export function Skeleton(props: Readonly<SkeletonProps>) {
    const { shape = 'text', width, height, className, style = {}, ...rest } = props;
    const id = useId();

    return (
        <>
            <Style styles={[{ style: { ...style, width, height }, selector: id }]} />
            <span className={clsx(css.skeleton, css[shape], id, className)} aria-hidden="true" {...rest} />
        </>
    );
}
