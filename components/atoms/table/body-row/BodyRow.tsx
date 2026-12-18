import { clsx } from 'clsx';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import type { TableColumn } from '../types/table-column';
import type { Row, TableRowAttributes, TableRowState } from '../types/row';
import { BodyCell } from './body-cell/BodyCell';
import css from './BodyRow.module.scss';

type BodyRowProps<R extends Row> = {
    row: R;
    rowIndex: number;
    columns: TableColumn<R>[];
    rowAttributes?: TableRowAttributes<R> | ((state: TableRowState<R>) => TableRowAttributes<R>);
};

export function BodyRow<R extends Row>(props: Readonly<BodyRowProps<R>>) {
    const { row, rowIndex, columns, rowAttributes } = props;
    const { className, ...attributes } =
        (typeof rowAttributes === 'function' ? rowAttributes({ row, rowIndex }) : rowAttributes) ?? {};

    return (
        <tr className={clsx(css.row, resolveStateClassName({ className, state: { row, rowIndex } }))} {...attributes}>
            {columns.map(column => (
                <BodyCell key={column.alternativeKey ?? column.label} row={row} rowIndex={rowIndex} column={column} />
            ))}
        </tr>
    );
}
