import { clsx } from 'clsx';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import { toAttributeSelector } from '@/utils/to-attribute-selector';
import { ErrorMessage } from '../error-message/ErrorMessage';
import { Style } from '../style/Style';
import { BodyRow } from './body-row/BodyRow';
import { BottomSelectAllRow } from './bottom-select-all-row/BottomSelectAllRow';
import { FootRow } from './foot-row/FootRow';
import { DictionaryText } from './dictionary-text/DictionaryText';
import { HeadRow } from './head-row/HeadRow';
import { CollapsibleRowsProvider } from './collapsible-rows-provider/CollapsibleRowsProvider';
import { LoadingIndicator } from './loading-indicator/LoadingIndicator';
import { SelectedCount } from './selected-count/SelectedCount';
import { SpanningRow } from './spanning-row/SpanningRow';
import { StackedControls } from './stacked-controls/StackedControls';
import { shouldShowSelectAllCheckbox } from './utils/should-show-select-all-checkbox';
import css from './Table.module.scss';
import type { TableCollapsibleRowConfig } from './types/table-collapsible-row-config';
import type { TableColumn } from './types/table-column';
import type { TableFooterConfig } from './types/table-footer-config';
import type { TableRowActionConfig } from './types/table-row-action-config';
import type { TableSelectableConfig } from './types/table-selectable-config';
import type { TableSortConfig } from './types/table-sort-config';
import type { TableStackedConfig } from './types/table-stacked-config';
import type { StringOrNumberPropertyValues } from '@/types/property-values';
import type { Row, TableRowAttributes, TableRowState } from './types/row';

export type TableProps<R extends Row, K extends string = string, H extends string = string> = {
    /** Names the table for screen readers. Visually hidden, unless `showCaption` is set. */
    caption: string;
    showCaption?: boolean;
    /**
     * Stacks a row's cells below each other on a narrow screen.
     * Without it, the table never stacks: it scrolls sideways when its columns don't fit.
     */
    stacked?: TableStackedConfig;
    noDataRender?: ReactNode;
    /**
     * Shows `loadingRender` instead of the rows, and turns sorting and "select all" off. To stop quick
     * clicks from starting several requests, turn it on in `onSort` itself, before the request starts.
     */
    loading?: boolean;
    /** Shown while `loading`, a loading animation by default. The row is as tall as this content. */
    loadingRender?: ReactNode;
    /** Shows `errorRender` instead of the rows, and turns "select all" off. `loading` wins when both are set. */
    error?: boolean;
    /** Shown with `error`, an error message by default. Give your own `role="alert"` to have it read out. */
    errorRender?: ReactNode;
    tableAttributes?: ComponentProps<'table'>;
    wrapperAttributes?: ComponentProps<'div'>;
    headAttributes?: ComponentProps<'thead'>;
    bodyAttributes?: ComponentProps<'tbody'>;
    rowAttributes?: TableRowAttributes<R> | ((state: TableRowState<R>) => TableRowAttributes<R>);
    sortable?: TableSortConfig<R, K>;
    /** Adds a first column of checkboxes to select rows with. The page keeps the selection. */
    selectable?: TableSelectableConfig<R>;
    /** Adds a column at the end with a button per row, which opens a row with more content below it. */
    collapsibleRow?: TableCollapsibleRowConfig<R>;
    /**
     * Adds a last column with a link per row, or a button with `type: 'button'`, and makes the whole
     * row clickable with it. It covers the row, so give a button or link of your own in a cell `position: relative`
     * and `z-index: 1`, or it can't be clicked.
     */
    rowAction?: TableRowActionConfig<R>;
    /**
     * Ends the table with rows of your own, e.g. for totals. It doesn't stack: it stays a normal footer.
     * Your rows only show with the table's rows: not while loading, with an error or without results.
     * A footer row without cells is left out. With `selectAllPosition` `'bottom'` or `'both'`, the "select all" checkbox
     * is the footer's first row. Without any row, there's no footer.
     */
    footer?: TableFooterConfig;
    columns: readonly TableColumn<R, K, H>[];
    rows: R[];
    /** The row field that identifies each row, e.g. `id`. Its value must be unique. */
    rowKey: StringOrNumberPropertyValues<R>;
    /**
     * The column that names each row for screen readers, e.g. the order number. Its cells render as
     * a `<th>`: on the cell "€84.50", a screen reader can then say "#1042, €84.50".
     * Several columns name the row together, in the order they have in the table.
     *
     * Takes the column's `header`. TypeScript only allows the headers in `columns` when those are written inline, or
     * declared as `[...] as const satisfies TableColumn<Order>[]`. A `TableColumn<Order>[]` or a Table with type
     * arguments (`<Table<Order>>`) takes any string.
     *
     * By default, all cells together name the row, except those of columns with `omitFromRowName`.
     */
    rowName?: NoInfer<H> | NoInfer<H>[];
};

export function Table<R extends Row, K extends string = string, H extends string = string>(
    props: Readonly<TableProps<R, K, H>>,
) {
    const {
        caption,
        showCaption,
        stacked,
        noDataRender = <DictionaryText messageKey="table.noResults" />,
        loading,
        loadingRender = <LoadingIndicator />,
        error,
        errorRender = (
            <ErrorMessage role="alert">
                <DictionaryText messageKey="table.error" />
            </ErrorMessage>
        ),
        sortable,
        selectable,
        collapsibleRow: collapsibleRowConfig,
        rowAction: rowActionConfig,
        footer,
        columns,
        rows,
        rowKey,
        rowName,
        headAttributes,
        bodyAttributes,
        rowAttributes,
        tableAttributes,
        wrapperAttributes,
    } = props;

    const { className: wrapperClassName, ...wrapperElementAttributes } = wrapperAttributes ?? {};
    const { className: tableClassName, ...tableElementAttributes } = tableAttributes ?? {};
    const { className: headClassName, ...headElementAttributes } = headAttributes ?? {};
    const { className: footClassName, ...footElementAttributes } = footer?.footerAttributes ?? {};

    const rowNameHeaders = rowName ? [rowName].flat() : [];
    const headers: string[] = columns.map(column => column.header);
    const unknownRowNameHeaders = rowNameHeaders.filter(header => !headers.includes(header));
    const duplicateHeaders = new Set(headers.filter((header, index) => headers.indexOf(header) !== index));

    if (process.env.NODE_ENV !== 'production') {
        unknownRowNameHeaders.forEach(header =>
            console.error(`Table "${caption}": rowName "${header}" doesn't match the header of any column.`),
        );
        duplicateHeaders.forEach(header =>
            console.error(
                `Table "${caption}": several columns have the header "${header}". Give each column its own header.`,
            ),
        );
    }

    const selectableConfig = selectable && {
        ...selectable,
        disabled: loading || error || selectable.disabled,
    };
    const showLoading = loading;
    const showError = error && !loading;
    const showEmpty = !rows.length && !error && !loading;
    const showRows = !!rows.length && !error && !loading;
    const footerRows = footer?.rows?.filter(footerRow => footerRow.cells.length) ?? [];
    const showFooterRows = !!footerRows.length && showRows;
    const showBottomSelectAllRow =
        selectableConfig && shouldShowSelectAllCheckbox({ rows, selectableConfig, position: 'bottom' });
    const columnCount =
        columns.length + (selectableConfig ? 1 : 0) + (collapsibleRowConfig ? 1 : 0) + (rowActionConfig ? 1 : 0);

    // How many lines a stacked row's data takes: one per column.
    const stackedLineCount = stacked && columns.length;

    return (
        <div
            data-stack-below={stacked?.stackBelow}
            data-stacked-line-count={stackedLineCount}
            className={clsx(css.wrapper, wrapperClassName)}
            {...wrapperElementAttributes}
        >
            <Style
                styles={[
                    {
                        selector: toAttributeSelector({
                            attribute: 'data-stacked-line-count',
                            value: stackedLineCount,
                        }),
                        style: { '--stacked-line-count': stackedLineCount } as CSSProperties,
                    },
                    ...columns.flatMap(({ width, minWidth }) => [
                        {
                            selector: toAttributeSelector({ attribute: 'data-column-width', value: width }),
                            style: { width },
                        },
                        {
                            selector: toAttributeSelector({ attribute: 'data-column-min-width', value: minWidth }),
                            style: { minWidth },
                        },
                    ]),
                ]}
            />

            {stacked && (
                <StackedControls
                    stacked={stacked}
                    columns={columns}
                    rows={rows}
                    sortable={sortable}
                    loading={loading}
                    selectableConfig={selectableConfig}
                />
            )}

            {selectableConfig && <SelectedCount selectableConfig={selectableConfig} />}

            <table
                role="table"
                tabIndex={-1}
                aria-busy={loading || undefined}
                className={clsx(css.table, tableClassName)}
                {...tableElementAttributes}
            >
                {/* `sr-only` on the caption itself would add an empty row below the header. */}
                <caption>
                    <span className={clsx(!showCaption && 'sr-only')}>{caption}</span>
                </caption>

                <thead role="rowgroup" className={clsx(css.head, headClassName)} {...headElementAttributes}>
                    <HeadRow
                        columns={columns}
                        rows={rows}
                        sortable={sortable}
                        selectableConfig={selectableConfig}
                        loading={loading}
                        collapsibleRowConfig={collapsibleRowConfig}
                        rowActionConfig={rowActionConfig}
                    />
                </thead>

                <tbody role="rowgroup" {...bodyAttributes}>
                    {showLoading && <SpanningRow columnCount={columnCount}>{loadingRender}</SpanningRow>}

                    {showError && <SpanningRow columnCount={columnCount}>{errorRender}</SpanningRow>}

                    {showEmpty && <SpanningRow columnCount={columnCount}>{noDataRender}</SpanningRow>}

                    <CollapsibleRowsProvider multiple={collapsibleRowConfig?.multiple}>
                        {showRows &&
                            rows.map((row, rowIndex) => (
                                <BodyRow
                                    key={String(row[rowKey])}
                                    row={row}
                                    rowIndex={rowIndex}
                                    rowKey={String(row[rowKey])}
                                    columns={columns}
                                    rowNameHeaders={rowNameHeaders}
                                    rowAttributes={rowAttributes}
                                    selectableConfig={selectableConfig}
                                    collapsibleRowConfig={collapsibleRowConfig}
                                    rowActionConfig={rowActionConfig}
                                    stacked={stacked}
                                    columnCount={columnCount}
                                />
                            ))}
                    </CollapsibleRowsProvider>
                </tbody>

                {(showBottomSelectAllRow || showFooterRows) && (
                    <tfoot role="rowgroup" className={clsx(css.foot, footClassName)} {...footElementAttributes}>
                        {showBottomSelectAllRow && (
                            <BottomSelectAllRow
                                rows={rows}
                                selectableConfig={selectableConfig}
                                columnCount={columnCount}
                            />
                        )}

                        {showFooterRows &&
                            footerRows.map((footerRow, footerRowIndex) => (
                                <FootRow key={footerRowIndex} footerRow={footerRow} columnCount={columnCount} />
                            ))}
                    </tfoot>
                )}
            </table>
        </div>
    );
}
