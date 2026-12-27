import type { ComponentProps, ReactNode } from 'react';
import type { SortDirection } from '@/types/sort-direction';
import type { Row, TableRowState } from './row';
import type { OmitStrict } from '@/types/omit-strict';

export type TableCellAttributes<R extends Row> = Omit<ComponentProps<'td'>, 'className'> & {
    className?: string | ((state: TableRowState<R>) => string | undefined);
};

export type TableHeaderCellAttributes = OmitStrict<ComponentProps<'th'>, 'style'>;

export type TableColumn<R extends Row, K extends string = string, H extends string = string> = {
    /** Identifies the column, so it must be unique in the table: "Price 2025" and "Price 2026", not "Price" twice. */
    header: H;
    headerSrOnly?: boolean;
    /**
     * Makes the column sortable: `sortable.onSort` gets it as `sortKey` when its header is clicked, and
     * `sortable.urlState` saves it in the URL.
     */
    sortableKey?: K;
    /**
     * Replaces "ascending" and "descending" for this column, e.g. `{ descending: 'newest first' }`: in the hidden
     * description of its sort button ("Sort newest first"), and in its options in the stacked "Sort by" Select
     * ("Date (newest first)").
     */
    sortLabels?: Partial<Record<SortDirection, string>>;
    width?: string;
    minWidth?: string;
    headerCellAttributes?: TableHeaderCellAttributes;
    /** The content of the column's cells. */
    renderer: ReactNode | ((state: TableRowState<R>) => ReactNode);
    cellAttributes?: TableCellAttributes<R> | ((state: TableRowState<R>) => TableCellAttributes<R>);
    /**
     * Leaves this column out of the row's name, e.g. a column with buttons.
     * Has no effect when `rowName` names a column.
     */
    omitFromRowName?: boolean;
};
