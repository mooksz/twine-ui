import type { ComponentProps, ReactNode } from 'react';

/** `columnCount` includes the columns the table adds itself, like the one with checkboxes. */
type TableFooterState = { columnCount: number };

export type TableFooterCell = {
    renderer: ReactNode | ((state: TableFooterState) => ReactNode);
    /** Give a cell a `colSpan` to put the next one under a later column. */
    cellAttributes?: ComponentProps<'td'> | ((state: TableFooterState) => ComponentProps<'td'>);
};

export type TableFooterRow = {
    cells: TableFooterCell[];
    rowAttributes?: ComponentProps<'tr'>;
};

export type TableFooterConfig = {
    /** Only show with the table's own rows: not while loading, with an error or without results. */
    rows?: TableFooterRow[];
    /** Do nothing without a footer: it only shows with `rows` or a "select all" checkbox at the bottom. */
    footerAttributes?: ComponentProps<'tfoot'>;
};
