import type { AriaAttributes } from 'react';
import type { DataAttributes } from '@/types/data-attributes';

/** Splits props into the aria props, the data props and the other props. */
export function splitAriaAndDataProps<Props extends object>(props: Props) {
    const entries = Object.entries(props);
    const isAriaProp = ([name]: [string, unknown]) => name.startsWith('aria-');
    const isDataProp = ([name]: [string, unknown]) => name.startsWith('data-');

    return {
        ariaProps: Object.fromEntries(entries.filter(isAriaProp)) as AriaAttributes,
        dataProps: Object.fromEntries(entries.filter(isDataProp)) as DataAttributes,
        otherProps: Object.fromEntries(entries.filter(entry => !isAriaProp(entry) && !isDataProp(entry))) as Omit<
            Props,
            keyof AriaAttributes | keyof DataAttributes
        >,
    };
}
