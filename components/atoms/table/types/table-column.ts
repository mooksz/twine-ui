import type { ComponentProps, ReactNode } from 'react';
import type { Row, TableRowState } from './row';

type TableCellAttributes<R extends Row> = Omit<ComponentProps<'td'>, 'className'> & {
    className?: string | ((state: TableRowState<R>) => string | undefined);
};

export type TableColumn<R extends Row, K extends string | null = string | null> = {
    label: string;
    labelSrOnly?: boolean;
    /** Makes the column sortable: `sortable.onSort` gets this key when its header is clicked. */
    sortableKey?: K;
    width?: string;
    minWidth?: string;
    headerCellAttributes?: ComponentProps<'th'>;
    cellRenderer: (state: TableRowState<R>) => ReactNode;
    cellAttributes?: TableCellAttributes<R> | ((state: TableRowState<R>) => TableCellAttributes<R>);
    /** Identifies the column instead of its `label`. Needed when two columns have the same label. */
    alternativeKey?: string;
    /**
     * Leaves this column out of the row's name, e.g. a column with buttons.
     * Has no effect when the table has a `rowName`.
     */
    omitFromRowName?: boolean;
};
