import { clsx } from 'clsx';
import { useId } from 'react';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import type { TableColumn } from '../types/table-column';
import type { TableSelectableConfig } from '../types/table-selectable-config';
import type { Row, TableRowAttributes, TableRowState } from '../types/row';
import { BodyCell } from './body-cell/BodyCell';
import { SelectCell } from './select-cell/SelectCell';
import css from './BodyRow.module.scss';

type BodyRowProps<R extends Row> = {
    row: R;
    rowIndex: number;
    columns: TableColumn<R>[];
    rowName?: string;
    rowAttributes?: TableRowAttributes<R> | ((state: TableRowState<R>) => TableRowAttributes<R>);
    selectable?: TableSelectableConfig<R>;
};

export function BodyRow<R extends Row>(props: Readonly<BodyRowProps<R>>) {
    const { row, rowIndex, columns, rowName, rowAttributes, selectable } = props;
    const rowId = useId();
    const {
        id = rowId,
        'aria-label': ariaLabel,
        'aria-labelledby': ariaLabelledBy,
        className,
        ...attributes
    } = (typeof rowAttributes === 'function' ? rowAttributes({ row, rowIndex }) : rowAttributes) ?? {};

    const cells = columns.map((column, columnIndex) => {
        const { cellAttributes } = column;
        const { id = `${rowId}-${columnIndex}` } =
            (typeof cellAttributes === 'function' ? cellAttributes({ row, rowIndex }) : cellAttributes) ?? {};

        return { id, key: column.alternativeKey ?? column.label, column };
    });

    // With a rowName, only that column's cell names the row. Otherwise all cells do, except omitFromRowName ones.
    const namingCells = cells.filter(({ key, column }) => (rowName ? key === rowName : !column.omitFromRowName));
    const cellNameIds = namingCells.map(({ id }) => id).join(' ');

    /*
     * The ids of the elements that name the row, for its checkbox: the row's own aria-labelledby,
     * or the row itself if it has an aria-label, otherwise the rowName cell (or all cells without
     * a rowName, except those of columns with omitFromRowName).
     */
    const rowNameIds = ariaLabelledBy ?? (ariaLabel ? id : cellNameIds);

    return (
        <tr
            id={id}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy ?? (ariaLabel ? undefined : cellNameIds)}
            className={clsx(css.row, resolveStateClassName({ className, state: { row, rowIndex } }))}
            {...attributes}
        >
            {selectable && <SelectCell row={row} rowIndex={rowIndex} selectable={selectable} rowNameIds={rowNameIds} />}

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
