import { clsx } from 'clsx';
import type { ComponentProps, ReactNode } from 'react';
import { dictionary } from '@/dictionary/dictionary';
import css from './Table.module.scss';
import { type ForRow, resolveForRow } from './utils/resolve-for-row';

type TableRow = { id: string | number };

type TableElementAttributes<Element extends 'tr' | 'td', Row> = Omit<ComponentProps<Element>, 'className'> & {
    className?: ForRow<string | undefined, Row>;
};

type TableColumn<Row extends TableRow> = {
    label: string;
    labelSrOnly?: boolean;
    width?: string;
    minWidth?: string;
    headerCellAttributes?: ComponentProps<'th'>;
    cellRenderer: (row: Row, rowIndex: number) => ReactNode;
    cellAttributes?: ForRow<TableElementAttributes<'td', Row>, Row>;
};

export type TableProps<Row extends TableRow> = Omit<ComponentProps<'table'>, 'children'> & {
    caption: string;
    showCaption?: boolean;
    noDataText?: string;
    wrapperAttributes?: Omit<ComponentProps<'div'>, 'className'>;
    headAttributes?: ComponentProps<'thead'>;
    bodyAttributes?: ComponentProps<'tbody'>;
    rowAttributes?: ForRow<TableElementAttributes<'tr', Row>, Row>;
    columns: TableColumn<Row>[];
    rows: Row[];
};

export function Table<Row extends TableRow>(props: Readonly<TableProps<Row>>) {
    const {
        caption,
        showCaption,
        noDataText = dictionary('table.noResults'),
        columns,
        rows,
        headAttributes,
        bodyAttributes,
        rowAttributes,
        wrapperAttributes,
        className,
        ...rest
    } = props;

    return (
        <div className={css.wrapper} {...wrapperAttributes}>
            <table className={clsx(css.table, className)} {...rest}>
                <caption className={clsx(!showCaption && 'sr-only')}>{caption}</caption>
                <colgroup>
                    {columns.map((column, columnIndex) => (
                        <col key={columnIndex} style={{ width: column.width }} />
                    ))}
                </colgroup>
                <thead {...headAttributes}>
                    <tr>
                        {columns.map((column, columnIndex) => {
                            const {
                                className: headerCellClassName,
                                style,
                                ...headerCellAttributes
                            } = column.headerCellAttributes ?? {};

                            return (
                                <th
                                    key={columnIndex}
                                    scope="col"
                                    className={clsx(css['header-cell'], headerCellClassName)}
                                    style={{ minWidth: column.minWidth, ...style }}
                                    {...headerCellAttributes}
                                >
                                    <span className={clsx(column.labelSrOnly && 'sr-only')}>{column.label}</span>
                                </th>
                            );
                        })}
                    </tr>
                </thead>
                <tbody {...bodyAttributes}>
                    {!rows.length && (
                        <tr>
                            <td colSpan={columns.length} className={css['empty-cell']}>
                                {noDataText}
                            </td>
                        </tr>
                    )}
                    {rows.map((row, rowIndex) => {
                        const { className: rowClassName, ...rowElementAttributes } =
                            resolveForRow({ value: rowAttributes, row, rowIndex }) ?? {};

                        return (
                            <tr
                                key={row.id}
                                className={clsx(css.row, resolveForRow({ value: rowClassName, row, rowIndex }))}
                                {...rowElementAttributes}
                            >
                                {columns.map((column, columnIndex) => {
                                    const { className: cellClassName, ...cellElementAttributes } =
                                        resolveForRow({ value: column.cellAttributes, row, rowIndex }) ?? {};

                                    return (
                                        <td
                                            key={columnIndex}
                                            className={clsx(
                                                css.cell,
                                                resolveForRow({ value: cellClassName, row, rowIndex }),
                                            )}
                                            {...cellElementAttributes}
                                        >
                                            {column.cellRenderer(row, rowIndex)}
                                        </td>
                                    );
                                })}
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
