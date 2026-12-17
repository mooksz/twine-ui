import type { ComponentProps } from 'react';

export type Row = Record<PropertyKey, unknown>;

export type StringOrNumberPropertyValues<R extends Row> = {
    [K in keyof R]: R[K] extends string | number ? K : never;
}[keyof R];

export type TableRowAttributes<R extends Row> = Omit<ComponentProps<'tr'>, 'className'> & {
    className?: string | ((row: R, rowIndex: number) => string | undefined);
};
