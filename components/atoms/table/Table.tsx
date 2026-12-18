import { clsx } from 'clsx';
import type { ComponentProps } from 'react';
import { dictionary } from '@/dictionary/dictionary';
import { BodyRow } from './body-row/BodyRow';
import { ColGroup } from './col-group/ColGroup';
import { EmptyRow } from './empty-row/EmptyRow';
import { HeadRow } from './head-row/HeadRow';
import css from './Table.module.scss';
import type { TableColumn } from './types/table-column';
import type { StringOrNumberPropertyValues } from '@/types/property-values';
import type { Row, TableRowAttributes, TableRowState } from './types/row';

export type TableProps<R extends Row> = {
    caption: string;
    showCaption?: boolean;
    noDataText?: string;
    tableAttributes?: ComponentProps<'table'>;
    wrapperAttributes?: ComponentProps<'div'>;
    headAttributes?: ComponentProps<'thead'>;
    bodyAttributes?: ComponentProps<'tbody'>;
    rowAttributes?: TableRowAttributes<R> | ((state: TableRowState<R>) => TableRowAttributes<R>);
    columns: TableColumn<R>[];
    rows: R[];
    rowKey: StringOrNumberPropertyValues<R>;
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
