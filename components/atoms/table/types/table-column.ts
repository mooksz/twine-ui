import type { ComponentProps, ReactNode } from 'react';
import type { Row, TableRowState } from './row';

type TableCellAttributes<R extends Row> = Omit<ComponentProps<'td'>, 'className'> & {
    className?: string | ((state: TableRowState<R>) => string | undefined);
};

export type TableColumn<R extends Row> = {
    label: string;
    labelSrOnly?: boolean;
    width?: string;
    minWidth?: string;
    headerCellAttributes?: ComponentProps<'th'>;
    cellRenderer: (row: R, rowIndex: number) => ReactNode;
    cellAttributes?: TableCellAttributes<R> | ((row: R, rowIndex: number) => TableCellAttributes<R>);
    alternativeKey?: string;
};
