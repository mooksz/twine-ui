import { clsx } from 'clsx';
import type { ComponentProps } from 'react';
import { dictionary } from '@/dictionary/dictionary';
import { isProd } from '@/utils/is-prod';
import { BodyRow } from './body-row/BodyRow';
import { ColGroup } from './col-group/ColGroup';
import { EmptyRow } from './empty-row/EmptyRow';
import { HeadRow } from './head-row/HeadRow';
import css from './Table.module.scss';
import type { TableColumn } from './types/table-column';
import type { StringOrNumberPropertyValues } from '@/types/property-values';
import type { Row, TableRowAttributes, TableRowState } from './types/row';

export type TableProps<R extends Row> = {
    /** Names the table for screen readers. Visually hidden, unless `showCaption` is set. */
    caption: string;
    /** Shows the caption below the table. */
    showCaption?: boolean;
    /** Shown in place of the rows when there are none. Defaults to the dictionary's `table.noResults`. */
    noDataText?: string;
    tableAttributes?: ComponentProps<'table'>;
    /** Attributes for the box around the table, which scrolls sideways when the table is too wide. */
    wrapperAttributes?: ComponentProps<'div'>;
    headAttributes?: ComponentProps<'thead'>;
    bodyAttributes?: ComponentProps<'tbody'>;
    rowAttributes?: TableRowAttributes<R> | ((state: TableRowState<R>) => TableRowAttributes<R>);
    columns: TableColumn<R>[];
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

export function Table<R extends Row>(props: Readonly<TableProps<R>>) {
    const {
        caption,
        showCaption,
        noDataText = dictionary('table.noResults'),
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

    const hasRowNameColumn = columns.some(column => (column.alternativeKey ?? column.label) === rowName);

    if (!isProd() && rowName && !hasRowNameColumn) {
        console.error(`Table "${caption}": no column has the rowName "${rowName}" as its alternativeKey or label.`);
    }

    return (
        <div className={clsx(css.wrapper, wrapperClassName)} {...wrapperElementAttributes}>
            <table className={clsx(css.table, tableClassName)} {...tableElementAttributes}>
                <caption className={clsx(!showCaption && 'sr-only')}>{caption}</caption>

                <ColGroup columns={columns} />

                <thead {...headAttributes}>
                    <HeadRow columns={columns} />
                </thead>

                <tbody {...bodyAttributes}>
                    {!rows.length && <EmptyRow columnCount={columns.length} text={noDataText} />}

                    {rows.map((row, rowIndex) => (
                        <BodyRow
                            key={String(row[rowKey])}
                            row={row}
                            rowIndex={rowIndex}
                            columns={columns}
                            rowName={rowName}
                            rowAttributes={rowAttributes}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
}
