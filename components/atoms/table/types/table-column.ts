import type { ComponentProps, ReactNode } from 'react';
import type { SortDirection } from '@/types/sort-direction';
import type { WithoutStyle } from '@/types/without-style';
import type { Row, TableRowState } from './row';

export type TableCellAttributes<R extends Row> = Omit<WithoutStyle<ComponentProps<'td'>>, 'className'> & {
    className?: string | ((state: TableRowState<R>) => string | undefined);
};

export type TableHeaderCellAttributes = WithoutStyle<ComponentProps<'th'>>;

export type TableColumn<R extends Row, K extends string = string> = {
    header: string;
    headerSrOnly?: boolean;
    /**
     * Makes the column sortable: `sortable.onSort` gets it as `sortKey` when its header is clicked, and
     * `sortable.urlState` saves it in the URL.
     */
    sortableKey?: K;
    /**
     * Replaces "ascending" and "descending" in this column's options in the stacked "Sort by" Select,
     * e.g. `{ descending: 'newest first' }` for "Date (newest first)".
     */
    sortLabels?: Partial<Record<SortDirection, string>>;
    width?: string;
    minWidth?: string;
    headerCellAttributes?: TableHeaderCellAttributes;
    /** The content of the column's cells. */
    renderer: ReactNode | ((state: TableRowState<R>) => ReactNode);
    cellAttributes?: TableCellAttributes<R> | ((state: TableRowState<R>) => TableCellAttributes<R>);
    /** Identifies the column instead of its `header`. Needed when two columns have the same header. */
    alternativeKey?: string;
    /**
     * Leaves this column out of the row's name, e.g. a column with buttons.
     * Has no effect when `rowName` names a column.
     */
    omitFromRowName?: boolean;
};
