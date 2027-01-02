import type { AriaAttributes } from 'react';

type PropEntry = [name: string, value: unknown];

/** Splits off the aria props from props. */
export function splitAriaProps<Props extends object>(props: Props) {
    const entries = Object.entries(props);
    const isAriaProp = ([name]: PropEntry) => name.startsWith('aria-');

    return {
        ariaProps: Object.fromEntries(entries.filter(isAriaProp)) as AriaAttributes,
        otherProps: Object.fromEntries(entries.filter(entry => !isAriaProp(entry))) as Omit<
            Props,
            keyof AriaAttributes
        >,
    };
}
