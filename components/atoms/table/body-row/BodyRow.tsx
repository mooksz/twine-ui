import { clsx } from 'clsx';
import { useId } from 'react';
import { isFunc } from '@/utils/is-func';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import type { TableCollapsibleRowConfig } from '../types/table-collapsible-row-config';
import type { TableColumn } from '../types/table-column';
import type { TableSelectableConfig } from '../types/table-selectable-config';
import type { Row, TableRowAttributes, TableRowState } from '../types/row';
import { BodyCell } from './body-cell/BodyCell';
import { CollapsibleRow } from './collapsible-row/CollapsibleRow';
import { CollapsibleRowCell } from './collapsible-row-cell/CollapsibleRowCell';
import { SelectCell } from './select-cell/SelectCell';
import { CollapsibleButtonCell } from './collapsible-button-cell/CollapsibleButtonCell';
import css from './BodyRow.module.scss';

type BodyRowProps<R extends Row> = {
    row: R;
    rowIndex: number;
    /** Identifies the row, to keep it open when the rows are sorted. */
    rowKey: string;
    columns: TableColumn<R>[];
    rowName?: string;
    rowAttributes?: TableRowAttributes<R> | ((state: TableRowState<R>) => TableRowAttributes<R>);
    selectable?: TableSelectableConfig<R>;
    collapsibleRow?: TableCollapsibleRowConfig<R>;
    columnCount: number;
};

export function BodyRow<R extends Row>(props: Readonly<BodyRowProps<R>>) {
    const { row, rowIndex, rowKey, columns, rowName, rowAttributes, selectable, collapsibleRow, columnCount } = props;
    const rowId = useId();
    const {
        id = rowId,
        'aria-label': ariaLabel,
        'aria-labelledby': ariaLabelledBy,
        className,
        ...attributes
    } = (isFunc(rowAttributes) ? rowAttributes({ row, rowIndex }) : rowAttributes) ?? {};

    const {
        id: collapsibleRowId = `${rowId}-collapsible-row`,
        className: collapsibleRowClassName,
        ...collapsibleRowAttributes
    } = (isFunc(collapsibleRow?.rowAttributes)
        ? collapsibleRow.rowAttributes({ row, rowIndex })
        : collapsibleRow?.rowAttributes) ?? {};

    const cells = columns.map((column, columnIndex) => {
        const { cellAttributes } = column;
        const { id = `${rowId}-${columnIndex}` } =
            (isFunc(cellAttributes) ? cellAttributes({ row, rowIndex }) : cellAttributes) ?? {};

        return { id, key: column.alternativeKey ?? column.label, column };
    });

    // With a rowName, only that column's cell names the row. Otherwise all cells do, except omitFromRowName ones.
    const namingCells = cells.filter(({ key, column }) => (rowName ? key === rowName : !column.omitFromRowName));
    const cellNameIds = namingCells.map(({ id }) => id).join(' ');

    /*
     * The ids of the elements that name the row, for its checkbox and chevron button: the row's own aria-labelledby,
     * or the row itself if it has an aria-label, otherwise the naming cells.
     */
    const rowNameIds = ariaLabelledBy ?? (ariaLabel ? id : cellNameIds);

    return (
        <>
            <tr
                role="row"
                id={id}
                aria-label={ariaLabel}
                aria-labelledby={ariaLabelledBy ?? (ariaLabel ? undefined : cellNameIds)}
                className={clsx(css.row, resolveStateClassName({ className, state: { row, rowIndex } }))}
                {...attributes}
            >
                {selectable && (
                    <SelectCell row={row} rowIndex={rowIndex} selectable={selectable} rowNameIds={rowNameIds} />
                )}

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

                {collapsibleRow && (
                    <CollapsibleButtonCell
                        row={row}
                        rowIndex={rowIndex}
                        rowKey={rowKey}
                        rowNameIds={rowNameIds}
                        collapsibleRowId={collapsibleRowId}
                        collapsibleRow={collapsibleRow}
                    />
                )}
            </tr>

            {collapsibleRow && (
                <CollapsibleRow
                    id={collapsibleRowId}
                    rowKey={rowKey}
                    className={resolveStateClassName({
                        className: collapsibleRowClassName,
                        state: { row, rowIndex },
                    })}
                    {...collapsibleRowAttributes}
                >
                    <CollapsibleRowCell
                        row={row}
                        rowIndex={rowIndex}
                        columnCount={columnCount}
                        collapsibleRow={collapsibleRow}
                    />
                </CollapsibleRow>
            )}
        </>
    );
}
