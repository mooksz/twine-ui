import type { ComponentProps, ReactNode } from 'react';
import type { WithoutStyle } from '@/types/without-style';

/** `columnCount` includes the columns the table adds itself, like the one with checkboxes. */
type TableFooterState = { columnCount: number };

export type TableFooterCell = {
    renderer: ReactNode | ((state: TableFooterState) => ReactNode);
    /** Give a cell a `colSpan` to put the next one under a later column. */
    cellAttributes?:
        WithoutStyle<ComponentProps<'td'>> | ((state: TableFooterState) => WithoutStyle<ComponentProps<'td'>>);
};

export type TableFooterRow = {
    cells: TableFooterCell[];
    rowAttributes?: WithoutStyle<ComponentProps<'tr'>>;
};

export type TableFooterConfig = {
    rows: TableFooterRow[];
    footerAttributes?: WithoutStyle<ComponentProps<'tfoot'>>;
};
