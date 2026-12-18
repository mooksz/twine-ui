import type { ComponentProps, ReactNode } from 'react';
import type { Row, TableRowState } from './row';

type TableCellAttributes<R extends Row> = Omit<ComponentProps<'td'>, 'className'> & {
    className?: string | ((state: TableRowState<R>) => string | undefined);
};

export type TableColumn<R extends Row> = {
    label: string;
    /** Hides the label visually, keeping it for screen readers. */
    labelSrOnly?: boolean;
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
