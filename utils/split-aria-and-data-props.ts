import type { AriaAttributes } from 'react';
import type { DataAttributes } from '@/types/data-attributes';

/** Splits off the aria and data props from props. */
export function splitAriaAndDataProps<Props extends object>(props: Props) {
    const entries = Object.entries(props);
    const isAriaOrDataProp = ([name]: [string, unknown]) => name.startsWith('aria-') || name.startsWith('data-');

    return {
        ariaAndDataProps: Object.fromEntries(entries.filter(isAriaOrDataProp)) as AriaAttributes & DataAttributes,
        otherProps: Object.fromEntries(entries.filter(entry => !isAriaOrDataProp(entry))) as Omit<
            Props,
            keyof AriaAttributes | keyof DataAttributes
        >,
    };
}
