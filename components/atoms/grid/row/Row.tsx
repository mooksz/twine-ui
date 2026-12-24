import { useRender } from '@base-ui/react/use-render';
import { clsx } from 'clsx';
import type { WithoutStyle } from '@/types/without-style';
import css from './Row.module.scss';

type RowWrap = 'wrap' | 'nowrap' | 'wrap-reverse';
type RowJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
type RowAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';

/**
 * Per breakpoint (styles/_breakpoints.scss): the base value holds on a phone
 * and up, until a larger breakpoint's value takes over.
 */
type RowProps = WithoutStyle<useRender.ComponentProps<'div'>> & {
    /** Whether columns that don't fit go to the next line (default `wrap`). */
    wrap?: RowWrap;
    wrapPhablet?: RowWrap;
    wrapTablet?: RowWrap;
    wrapLaptop?: RowWrap;
    wrapDesktop?: RowWrap;
    /** Lays the columns out right to left; `false` undoes a smaller breakpoint's. */
    reverse?: boolean;
    reversePhablet?: boolean;
    reverseTablet?: boolean;
    reverseLaptop?: boolean;
    reverseDesktop?: boolean;
    /** Where the columns sit along the row when they don't fill it. */
    justify?: RowJustify;
    justifyPhablet?: RowJustify;
    justifyTablet?: RowJustify;
    justifyLaptop?: RowJustify;
    justifyDesktop?: RowJustify;
    /** How columns of different heights line up (default `stretch`). */
    align?: RowAlign;
    alignPhablet?: RowAlign;
    alignTablet?: RowAlign;
    alignLaptop?: RowAlign;
    alignDesktop?: RowAlign;
};

type BreakpointPrefix = '' | 'phablet-' | 'tablet-' | 'laptop-' | 'desktop-';

function reverseClass(prefix: BreakpointPrefix, reverse?: boolean) {
    if (reverse === undefined) return undefined;

    return reverse ? css[`${prefix}reverse`] : css[`${prefix}no-reverse`];
}

export function Row(props: Readonly<RowProps>) {
    const {
        wrap,
        wrapPhablet,
        wrapTablet,
        wrapLaptop,
        wrapDesktop,
        reverse,
        reversePhablet,
        reverseTablet,
        reverseLaptop,
        reverseDesktop,
        justify,
        justifyPhablet,
        justifyTablet,
        justifyLaptop,
        justifyDesktop,
        align,
        alignPhablet,
        alignTablet,
        alignLaptop,
        alignDesktop,
        render,
        className,
        ...rest
    } = props;

    return useRender({
        defaultTagName: 'div',
        render,
        props: {
            className: clsx(
                css.row,
                wrap && css[`wrap-${wrap}`],
                wrapPhablet && css[`phablet-wrap-${wrapPhablet}`],
                wrapTablet && css[`tablet-wrap-${wrapTablet}`],
                wrapLaptop && css[`laptop-wrap-${wrapLaptop}`],
                wrapDesktop && css[`desktop-wrap-${wrapDesktop}`],
                reverseClass('', reverse),
                reverseClass('phablet-', reversePhablet),
                reverseClass('tablet-', reverseTablet),
                reverseClass('laptop-', reverseLaptop),
                reverseClass('desktop-', reverseDesktop),
                justify && css[`justify-${justify}`],
                justifyPhablet && css[`phablet-justify-${justifyPhablet}`],
                justifyTablet && css[`tablet-justify-${justifyTablet}`],
                justifyLaptop && css[`laptop-justify-${justifyLaptop}`],
                justifyDesktop && css[`desktop-justify-${justifyDesktop}`],
                align && css[`align-${align}`],
                alignPhablet && css[`phablet-align-${alignPhablet}`],
                alignTablet && css[`tablet-align-${alignTablet}`],
                alignLaptop && css[`laptop-align-${alignLaptop}`],
                alignDesktop && css[`desktop-align-${alignDesktop}`],
                className,
            ),
            ...rest,
        },
    });
}
