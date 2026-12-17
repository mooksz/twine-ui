import { clsx } from 'clsx';
import type { TableColumn } from '../../types/table-column';
import type { Row } from '../../types/row';
import { resolveRowValue } from '../../utils/resolve-row-value';
import css from './BodyCell.module.scss';

type BodyCellProps<R extends Row> = {
    row: R;
    rowIndex: number;
    column: TableColumn<R>;
};

export function BodyCell<R extends Row>(props: Readonly<BodyCellProps<R>>) {
    const { row, rowIndex, column } = props;
    const { cellRenderer, cellAttributes } = column;
    const { className, ...attributes } = resolveRowValue({ value: cellAttributes, row, rowIndex }) ?? {};

    return (
        <td className={clsx(css.cell, resolveRowValue({ value: className, row, rowIndex }))} {...attributes}>
            {cellRenderer(row, rowIndex)}
        </td>
    );
}
