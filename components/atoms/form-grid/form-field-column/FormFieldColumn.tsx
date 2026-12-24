import type { ComponentProps } from 'react';
import { clsx } from 'clsx';
import type { WithoutStyle } from '@/types/without-style';
import css from './FormFieldColumn.module.scss';

type FormFieldColumnSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

/**
 * Per breakpoint (styles/_breakpoints.scss): the base value holds on a phone
 * and up, until a larger breakpoint's value takes over.
 */
type FormFieldColumnProps = WithoutStyle<ComponentProps<'div'>> & {
    span?: FormFieldColumnSpan;
    spanPhablet?: FormFieldColumnSpan;
    spanTablet?: FormFieldColumnSpan;
    spanLaptop?: FormFieldColumnSpan;
    spanDesktop?: FormFieldColumnSpan;
};

/** One field's cell of a FormFieldRow's 12-column grid, sized per breakpoint. */
export function FormFieldColumn(props: Readonly<FormFieldColumnProps>) {
    const { span = 12, spanPhablet, spanTablet, spanLaptop, spanDesktop, className, ...rest } = props;

    return (
        <div
            className={clsx(
                css['form-field-column'],
                css[`span-${span}`],
                spanPhablet && css[`phablet-span-${spanPhablet}`],
                spanTablet && css[`tablet-span-${spanTablet}`],
                spanLaptop && css[`laptop-span-${spanLaptop}`],
                spanDesktop && css[`desktop-span-${spanDesktop}`],
                className,
            )}
            {...rest}
        />
    );
}
