import type { ComponentProps, ReactNode } from 'react';

/** `columnCount` includes the columns the table adds itself, like the one with checkboxes. */
type TableFooterState = { columnCount: number };

export type TableFooterCell = {
    renderer: ReactNode | ((state: TableFooterState) => ReactNode);
    /**
     * Give a cell a `colSpan` to put the next one under a later column. Don't use `rowSpan`: the stacked labels
     * don't count it.
     */
    cellAttributes?: ComponentProps<'td'> | ((state: TableFooterState) => ComponentProps<'td'>);
};

export type TableFooterRow = {
    cells: TableFooterCell[];
    rowAttributes?: ComponentProps<'tr'>;
};

export type TableFooterConfig = {
    rows: TableFooterRow[];
    footerAttributes?: ComponentProps<'tfoot'>;
};
