import { clsx } from 'clsx';
import type { ComponentProps, ReactNode } from 'react';
import { dictionary } from '@/dictionary/dictionary';
import { isProd } from '@/utils/is-prod';
import { BodyRow } from './body-row/BodyRow';
import { ColGroup } from './col-group/ColGroup';
import { EmptyRow } from './empty-row/EmptyRow';
import { HeadRow } from './head-row/HeadRow';
import { StackedControls } from './stacked-controls/StackedControls';
import css from './Table.module.scss';
import type { TableColumn } from './types/table-column';
import type { TableSelectableConfig } from './types/table-selectable-config';
import type { TableSortConfig } from './types/table-sort-config';
import type { StringOrNumberPropertyValues } from '@/types/property-values';
import type { Row, TableRowAttributes, TableRowState } from './types/row';

export type TableProps<R extends Row, K extends string = string> = {
    /** Names the table for screen readers. Visually hidden, unless `showCaption` is set. */
    caption: string;
    showCaption?: boolean;
    /**
     * Below this breakpoint, a row's cells are stacked, each with its column's label before the value.
     * The header is hidden then, so a "Sort by" Select and a "Select all" checkbox show above the rows.
     * Without it, the table never stacks: it scrolls sideways when its columns don't fit.
     */
    stackBelow?: 'phablet' | 'tablet' | 'laptop' | 'desktop';
    /** Leaves out the "Sort by" Select above stacked rows. The rows can't be sorted there then. */
    hideStackedSortSelect?: boolean;
    /** Leaves out everything above stacked rows: the "Sort by" Select and the "Select all" checkbox. */
    hideStackedControls?: boolean;
    noDataRender?: ReactNode;
    tableAttributes?: ComponentProps<'table'>;
    wrapperAttributes?: ComponentProps<'div'>;
    headAttributes?: ComponentProps<'thead'>;
    bodyAttributes?: ComponentProps<'tbody'>;
    rowAttributes?: TableRowAttributes<R> | ((state: TableRowState<R>) => TableRowAttributes<R>);
    sortable?: TableSortConfig<K>;
    /** Adds a first column of checkboxes to select rows with. The page keeps the selection. */
    selectable?: TableSelectableConfig<R>;
    columns: TableColumn<R, K>[];
    rows: R[];
    /** The row field that identifies each row, e.g. `id`. Its value must be unique. */
    rowKey: StringOrNumberPropertyValues<R>;
    /**
     * The column that names each row for screen readers, e.g. the order number. Its cells render as
     * a `<th>`: on the cell "€84.50", a screen reader can then say "#1042, €84.50".
     *
     * Takes the column's `alternativeKey` if it has one, otherwise its `label`. The `label` of a
     * column with an `alternativeKey` doesn't match.
     *
     * By default, all cells together name the row, except those of columns with `omitFromRowName`.
     */
    rowName?: string;
};

export function Table<R extends Row, K extends string = string>(props: Readonly<TableProps<R, K>>) {
    const {
        caption,
        showCaption,
        stackBelow,
        hideStackedSortSelect,
        hideStackedControls,
        noDataRender = dictionary('table.noResults'),
        sortable,
        selectable,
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

    const hasRowNameColumn = columns.some(column => (column.alternativeKey ?? column.label) === rowName);

    if (!isProd() && rowName && !hasRowNameColumn) {
        console.error(`Table "${caption}": no column has the rowName "${rowName}" as its alternativeKey or label.`);
    }

    const columnCount = columns.length + (selectable ? 1 : 0);

    return (
        <div
            data-stack-below={stackBelow}
            className={clsx(css.wrapper, wrapperClassName)}
            {...wrapperElementAttributes}
        >
            {stackBelow && !hideStackedControls && (
                <StackedControls
                    hideSortSelect={hideStackedSortSelect}
                    columns={columns}
                    rows={rows}
                    sortable={sortable}
                    selectable={selectable}
                />
            )}

            <table role="table" className={clsx(css.table, tableClassName)} {...tableElementAttributes}>
                <caption className={clsx(!showCaption && 'sr-only')}>{caption}</caption>

                <ColGroup columns={columns} isSelectable={!!selectable} />

                <thead role="rowgroup" className={clsx(css.head, headClassName)} {...headElementAttributes}>
                    <HeadRow columns={columns} rows={rows} sortable={sortable} selectable={selectable} />
                </thead>

                <tbody role="rowgroup" {...bodyAttributes}>
                    {!rows.length && <EmptyRow columnCount={columnCount}>{noDataRender}</EmptyRow>}

                    {rows.map((row, rowIndex) => (
                        <BodyRow
                            key={String(row[rowKey])}
                            row={row}
                            rowIndex={rowIndex}
                            columns={columns}
                            rowName={rowName}
                            rowAttributes={rowAttributes}
                            selectable={selectable}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
}
