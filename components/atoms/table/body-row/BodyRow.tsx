import { clsx } from 'clsx';
import { useId } from 'react';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import type { TableColumn } from '../types/table-column';
import type { Row, TableRowAttributes, TableRowState } from '../types/row';
import { BodyCell } from './body-cell/BodyCell';
import css from './BodyRow.module.scss';

type BodyRowProps<R extends Row> = {
    row: R;
    rowIndex: number;
    columns: TableColumn<R>[];
    rowName?: string;
    rowAttributes?: TableRowAttributes<R> | ((state: TableRowState<R>) => TableRowAttributes<R>);
};

export function BodyRow<R extends Row>(props: Readonly<BodyRowProps<R>>) {
    const { row, rowIndex, columns, rowName, rowAttributes } = props;
    const rowId = useId();
    const { className, ...attributes } =
        (typeof rowAttributes === 'function' ? rowAttributes({ row, rowIndex }) : rowAttributes) ?? {};

    const cells = columns.map((column, columnIndex) => {
        const { cellAttributes } = column;
        const { id = `${rowId}-${columnIndex}` } =
            (typeof cellAttributes === 'function' ? cellAttributes({ row, rowIndex }) : cellAttributes) ?? {};

        return { id, key: column.alternativeKey ?? column.label, column };
    });

    const namingCells = cells.filter(({ key, column }) => (rowName ? key === rowName : !column.omitFromRowName));
    const rowNameIds = namingCells.map(({ id }) => id).join(' ');

    return (
        <tr
            aria-labelledby={attributes['aria-label'] ? undefined : rowNameIds}
            className={clsx(css.row, resolveStateClassName({ className, state: { row, rowIndex } }))}
            {...attributes}
        >
            {cells.map(({ id, key, column }) => (
                <BodyCell
                    key={key}
                    id={id}
                    row={row}
                    rowIndex={rowIndex}
                    column={column}
                    isRowHeader={key === rowName}
                />
            ))}
        </tr>
    );
}
