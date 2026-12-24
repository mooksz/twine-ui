import { useRender } from '@base-ui/react/use-render';
import { clsx } from 'clsx';
import type { WithoutStyle } from '@/types/without-style';
import css from './Column.module.scss';

/** Columns to cover, or `auto` to be as wide as its content. */
type ColumnSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 'auto';

/** Columns to skip before this one; 0 resets an offset from a smaller layout. */
type ColumnOffset = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11;

/**
 * Per breakpoint (styles/_breakpoints.scss): the base value holds on a phone
 * and up, until a larger breakpoint's value takes over.
 */
type ColumnProps = WithoutStyle<useRender.ComponentProps<'div'>> & {
    span?: ColumnSpan;
    spanPhablet?: ColumnSpan;
    spanTablet?: ColumnSpan;
    spanLaptop?: ColumnSpan;
    spanDesktop?: ColumnSpan;
    offset?: ColumnOffset;
    offsetPhablet?: ColumnOffset;
    offsetTablet?: ColumnOffset;
    offsetLaptop?: ColumnOffset;
    offsetDesktop?: ColumnOffset;
};

/** One cell of a Row's 12-column grid, sized per breakpoint. */
export function Column(props: Readonly<ColumnProps>) {
    const {
        span = 12,
        spanPhablet,
        spanTablet,
        spanLaptop,
        spanDesktop,
        offset,
        offsetPhablet,
        offsetTablet,
        offsetLaptop,
        offsetDesktop,
        render,
        className,
        ...rest
    } = props;

    return useRender({
        defaultTagName: 'div',
        render,
        props: {
            className: clsx(
                css.column,
                css[`span-${span}`],
                spanPhablet && css[`phablet-span-${spanPhablet}`],
                spanTablet && css[`tablet-span-${spanTablet}`],
                spanLaptop && css[`laptop-span-${spanLaptop}`],
                spanDesktop && css[`desktop-span-${spanDesktop}`],
                offset !== undefined && css[`offset-${offset}`],
                offsetPhablet !== undefined && css[`phablet-offset-${offsetPhablet}`],
                offsetTablet !== undefined && css[`tablet-offset-${offsetTablet}`],
                offsetLaptop !== undefined && css[`laptop-offset-${offsetLaptop}`],
                offsetDesktop !== undefined && css[`desktop-offset-${offsetDesktop}`],
                className,
            ),
            ...rest,
        },
    });
}
