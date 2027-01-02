import type { ComponentProps, ReactNode } from 'react';
import type { OmitStrict } from '@/types/omit-strict';
import type { Button } from '../../button/Button';
import type { Row, TableRowAttributes, TableRowState } from './row';
import type { TableCellAttributes, TableHeaderCellAttributes } from './table-column';

/** Without what the table sets itself, like the button's name: that's the `label` and the row's name. */
export type TableCollapsibleButtonAttributes = OmitStrict<
    ComponentProps<typeof Button>,
    | 'aria-controls'
    | 'aria-expanded'
    | 'aria-label'
    | 'aria-labelledby'
    | 'children'
    | 'icon'
    | 'iconOnly'
    | 'iconPosition'
    | 'loading'
    | 'nativeButton'
    | 'onClick'
    | 'render'
    | 'variant'
>;

type TableCollapsibleRowAttributes<R extends Row> = OmitStrict<
    TableRowAttributes<R>,
    'aria-hidden' | 'children' | 'hidden'
>;

type TableWrappedContent<R extends Row> = {
    unwrap?: false;
    /**
     * Lets the browser's page search (Ctrl+F or Cmd+F) find text in closed rows, and opens the row with the match.
     * Padding from your own `cellAttributes` also shows while the row is closed: give it to the content instead.
     */
    hiddenUntilFound?: boolean;
    /** For the cell around the content. The cell of the button has `buttonCellAttributes`. */
    cellAttributes?: TableCellAttributes<R> | ((state: TableRowState<R>) => TableCellAttributes<R>);
};

type TableUnwrappedContent = {
    /**
     * Leaves out the cell around the content: the `renderer` returns its own cells, `columnCount` wide together.
     * Give them `role="cell"` in a `stacked` table, so a screen reader still reads them as cells.
     */
    unwrap: true;
    hiddenUntilFound?: never;
    cellAttributes?: never;
};

type TableContentCellConfig<R extends Row> = TableWrappedContent<R> | TableUnwrappedContent;

type TableCollapsibleContentState<R extends Row> = TableRowState<R> & { columnCount: number };

type TableCollapsibleRowToggleChange<R extends Row> = TableRowState<R> & { open: boolean };

export type TableCollapsibleRowConfig<R extends Row> = TableContentCellConfig<R> & {
    /** The content of the row that opens. `columnCount` includes the columns the table adds itself. */
    renderer: ReactNode | ((state: TableCollapsibleContentState<R>) => ReactNode);
    /** Lets several rows be open at once. By default, opening a row closes the other one. */
    multiple?: boolean;
    /**
     * Called when a visitor opens or closes a row, e.g. to fetch its content. With `hiddenUntilFound`, also when
     * the page search opens one. The row that closes because another opens isn't reported.
     */
    onToggle?: (change: TableCollapsibleRowToggleChange<R>) => void;
    /** The hidden text of the button, before the row's name: "More info about" by default. */
    label?: string;
    /** The hidden header of the column with the buttons: "More info" by default. */
    header?: string;
    headerCellAttributes?: TableHeaderCellAttributes;
    buttonAttributes?:
        TableCollapsibleButtonAttributes | ((state: TableRowState<R>) => TableCollapsibleButtonAttributes);
    /** For the cell around the button. */
    buttonCellAttributes?: TableCellAttributes<R> | ((state: TableRowState<R>) => TableCellAttributes<R>);
    /** For the row that opens, not the one with the button. */
    rowAttributes?: TableCollapsibleRowAttributes<R> | ((state: TableRowState<R>) => TableCollapsibleRowAttributes<R>);
};
