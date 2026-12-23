/** Allows `data-` attributes in a props object: TypeScript only accepts them by itself in JSX. */
export type DataAttributes = {
    [dataAttribute: `data-${string}`]: string | number | boolean | undefined;
};
