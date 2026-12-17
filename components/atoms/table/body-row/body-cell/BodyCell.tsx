import { clsx } from 'clsx';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import type { TableColumn } from '../../types/table-column';
import type { Row } from '../../types/row';
import css from './BodyCell.module.scss';

type BodyCellProps<R extends Row> = {
    row: R;
    rowIndex: number;
    column: TableColumn<R>;
};

export function BodyCell<R extends Row>(props: Readonly<BodyCellProps<R>>) {
    const { row, rowIndex, column } = props;
    const { cellRenderer, cellAttributes } = column;
    const { className, ...attributes } =
        (typeof cellAttributes === 'function' ? cellAttributes({ row, rowIndex }) : cellAttributes) ?? {};

    return (
        <td className={clsx(css.cell, resolveStateClassName({ className, state: { row, rowIndex } }))} {...attributes}>
            {cellRenderer({ row, rowIndex })}
        </td>
    );
}
