import type { ComponentProps } from 'react';
import type { WithoutStyle } from '@/types/without-style';

export type Row = Record<PropertyKey, unknown>;

export type TableRowState<R extends Row> = { row: R; rowIndex: number };

export type TableRowAttributes<R extends Row> = Omit<WithoutStyle<ComponentProps<'tr'>>, 'className'> & {
    className?: string | ((state: TableRowState<R>) => string | undefined);
};
