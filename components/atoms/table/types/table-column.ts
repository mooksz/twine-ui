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
    cellRenderer: (state: TableRowState<R>) => ReactNode;
    cellAttributes?: TableCellAttributes<R> | ((state: TableRowState<R>) => TableCellAttributes<R>);
    alternativeKey?: string;
    omitFromRowName?: boolean;
};
