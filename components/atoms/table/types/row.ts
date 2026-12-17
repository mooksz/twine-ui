import type { ComponentProps } from 'react';

export type Row = Record<PropertyKey, unknown>;

export type TableRowState<R extends Row> = { row: R; rowIndex: number };

export type TableRowAttributes<R extends Row> = Omit<ComponentProps<'tr'>, 'className'> & {
    className?: string | ((state: TableRowState<R>) => string | undefined);
};
