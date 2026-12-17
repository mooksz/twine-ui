import type { ComponentProps } from 'react';

export type Row = Record<PropertyKey, unknown>;

export type TableRowAttributes<R extends Row> = Omit<ComponentProps<'tr'>, 'className'> & {
    className?: string | ((row: R, rowIndex: number) => string | undefined);
};
