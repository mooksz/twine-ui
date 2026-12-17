import { clsx } from 'clsx';
import type { ComponentProps, ReactNode } from 'react';
import { dictionary } from '@/dictionary/dictionary';
import css from './Table.module.scss';
import { type ForRow, resolveForRow } from './utils/resolve-for-row';

type TableRow = { id: string | number };

type TableColumn<Row extends TableRow> = {
    label: string;
    labelSrOnly?: boolean;
    width?: string;
    minWidth?: string;
    headerCellAttributes?: ComponentProps<'th'>;
    cellRenderer: (row: Row, rowIndex: number) => ReactNode;
    cellAttributes?: ForRow<Omit<ComponentProps<'td'>, 'className'>, Row>;
    cellClassName?: ForRow<string | undefined, Row>;
};

export type TableProps<Row extends TableRow> = Omit<ComponentProps<'table'>, 'children'> & {
    caption: string;
    showCaption?: boolean;
    noDataText?: string;
    wrapperAttributes?: Omit<ComponentProps<'div'>, 'className'>;
    headAttributes?: ComponentProps<'thead'>;
    bodyAttributes?: ComponentProps<'tbody'>;
    rowAttributes?: ForRow<Omit<ComponentProps<'tr'>, 'className'>, Row>;
    rowClassName?: ForRow<string | undefined, Row>;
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
        rowClassName,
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
                    {rows.map((row, rowIndex) => (
                        <tr
                            key={row.id}
                            className={clsx(css.row, resolveForRow({ value: rowClassName, row, rowIndex }))}
                            {...resolveForRow({ value: rowAttributes, row, rowIndex })}
                        >
                            {columns.map((column, columnIndex) => (
                                <td
                                    key={columnIndex}
                                    className={clsx(
                                        css.cell,
                                        resolveForRow({ value: column.cellClassName, row, rowIndex }),
                                    )}
                                    {...resolveForRow({ value: column.cellAttributes, row, rowIndex })}
                                >
                                    {column.cellRenderer(row, rowIndex)}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
