import type { DataAttributes } from '@/types/data-attributes';

/** Splits off the data props from props. */
export function splitDataProps<Props extends object>(props: Props) {
    const entries = Object.entries(props);
    const isDataProp = ([name]: [string, unknown]) => name.startsWith('data-');

    return {
        dataProps: Object.fromEntries(entries.filter(isDataProp)) as DataAttributes,
        otherProps: Object.fromEntries(entries.filter(entry => !isDataProp(entry))) as Omit<
            Props,
            keyof DataAttributes
        >,
    };
}
