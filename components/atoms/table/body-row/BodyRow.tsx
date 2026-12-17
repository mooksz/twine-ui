import { clsx } from 'clsx';
import type { TableColumn } from '../types/table-column';
import type { Row, TableRowAttributes } from '../types/row';
import { BodyCell } from './body-cell/BodyCell';
import css from './BodyRow.module.scss';
import { resolveRowValue } from '../utils/resolve-row-value';

type BodyRowProps<R extends Row> = {
    row: R;
    rowIndex: number;
    columns: TableColumn<R>[];
    rowAttributes?: TableRowAttributes<R> | ((row: R, rowIndex: number) => TableRowAttributes<R>);
};

export function BodyRow<R extends Row>(props: Readonly<BodyRowProps<R>>) {
    const { row, rowIndex, columns, rowAttributes } = props;
    const { className, ...attributes } = resolveRowValue({ value: rowAttributes, row, rowIndex }) ?? {};

    return (
        <tr className={clsx(css.row, resolveRowValue({ value: className, row, rowIndex }))} {...attributes}>
            {columns.map((column, columnIndex) => (
                <BodyCell key={columnIndex} row={row} rowIndex={rowIndex} column={column} />
            ))}
        </tr>
    );
}
