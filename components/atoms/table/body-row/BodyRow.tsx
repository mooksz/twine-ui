import { clsx } from 'clsx';
import { useId } from 'react';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import { resolveStateProps } from '@/utils/resolve-state-props';
import type { TableCollapsibleRowConfig } from '../types/table-collapsible-row-config';
import type { TableColumn } from '../types/table-column';
import type { TableRowActionConfig } from '../types/table-row-action-config';
import type { TableSelectableConfig } from '../types/table-selectable-config';
import type { TableStackedConfig } from '../types/table-stacked-config';
import type { Row, TableRowAttributes, TableRowState } from '../types/row';
import { getColumnKey } from '../utils/get-column-key';
import { BodyCell } from './body-cell/BodyCell';
import { CollapsibleRow } from './collapsible-row/CollapsibleRow';
import { CollapsibleRowCell } from './collapsible-row-cell/CollapsibleRowCell';
import { SelectCell } from './select-cell/SelectCell';
import { CollapsibleButtonCell } from './collapsible-button-cell/CollapsibleButtonCell';
import { RowActionCell } from './row-action-cell/RowActionCell';
import css from './BodyRow.module.scss';

type BodyRowProps<R extends Row> = {
    row: R;
    rowIndex: number;
    /** Identifies the row, to keep it open when the rows are sorted. */
    rowKey: string;
    columns: TableColumn<R>[];
    /** The `alternativeKey` or `header` of each column that names the row. Empty: all cells name it. */
    rowNameKeys: string[];
    rowAttributes?: TableRowAttributes<R> | ((state: TableRowState<R>) => TableRowAttributes<R>);
    selectableConfig?: TableSelectableConfig<R>;
    collapsibleRowConfig?: TableCollapsibleRowConfig<R>;
    rowActionConfig?: TableRowActionConfig<R>;
    stacked?: TableStackedConfig;
    columnCount: number;
};

export function BodyRow<R extends Row>(props: Readonly<BodyRowProps<R>>) {
    const {
        row,
        rowIndex,
        rowKey,
        columns,
        rowNameKeys,
        rowAttributes,
        selectableConfig,
        collapsibleRowConfig,
        rowActionConfig,
        stacked,
        columnCount,
    } = props;
    const rowId = useId();
    const {
        id = rowId,
        'aria-label': ariaLabel,
        'aria-labelledby': ariaLabelledBy,
        className,
        ...attributes
    } = resolveStateProps({ props: rowAttributes, state: { row, rowIndex } }) ?? {};

    const {
        id: collapsibleRowId = `${rowId}-collapsible-row`,
        className: collapsibleRowClassName,
        ...collapsibleRowAttributes
    } = resolveStateProps({ props: collapsibleRowConfig?.rowAttributes, state: { row, rowIndex } }) ?? {};

    const cells = columns.map((column, columnIndex) => {
        const { cellAttributes } = column;
        const { id = `${rowId}-${columnIndex}` } =
            resolveStateProps({ props: cellAttributes, state: { row, rowIndex } }) ?? {};

        return { id, key: getColumnKey(column), column };
    });

    // With rowNameKeys, only those columns' cells name the row. Otherwise all cells do, except omitFromRowName ones.
    const namingCells = cells.filter(({ key, column }) =>
        rowNameKeys.length ? rowNameKeys.includes(key) : !column.omitFromRowName,
    );
    const cellNameIds = namingCells.map(({ id }) => id).join(' ');

    /*
     * The ids of the elements that name the row, for its checkbox, chevron button and action: the row's own
     * aria-labelledby, or the row itself if it has an aria-label, otherwise the naming cells.
     */
    const rowNameIds = ariaLabelledBy ?? (ariaLabel ? id : cellNameIds);

    return (
        <>
            <tr
                role="row"
                id={id}
                aria-label={ariaLabel}
                aria-labelledby={ariaLabelledBy ?? (ariaLabel ? undefined : cellNameIds)}
                className={clsx(
                    css.row,
                    rowActionConfig && css.clickable,
                    resolveStateClassName({ className, state: { row, rowIndex } }),
                )}
                {...attributes}
            >
                {selectableConfig && (
                    <SelectCell
                        row={row}
                        rowIndex={rowIndex}
                        selectableConfig={selectableConfig}
                        rowNameIds={rowNameIds}
                        isOnOwnLine={stacked?.checkboxOnOwnLine}
                    />
                )}

                {cells.map(({ id, key, column }) => (
                    <BodyCell
                        key={key}
                        id={id}
                        row={row}
                        rowIndex={rowIndex}
                        column={column}
                        isRowHeader={rowNameKeys.includes(key)}
                    />
                ))}

                {collapsibleRowConfig && (
                    <CollapsibleButtonCell
                        row={row}
                        rowIndex={rowIndex}
                        rowKey={rowKey}
                        rowNameIds={rowNameIds}
                        collapsibleRowId={collapsibleRowId}
                        collapsibleRowConfig={collapsibleRowConfig}
                        isOnOwnLine={stacked?.collapsibleButtonOnOwnLine}
                    />
                )}

                {rowActionConfig && (
                    <RowActionCell
                        row={row}
                        rowIndex={rowIndex}
                        rowNameIds={rowNameIds}
                        rowActionConfig={rowActionConfig}
                        isOnOwnLine={stacked?.rowActionOnOwnLine}
                    />
                )}
            </tr>

            {collapsibleRowConfig && (
                <CollapsibleRow
                    id={collapsibleRowId}
                    rowKey={rowKey}
                    hiddenUntilFound={collapsibleRowConfig.hiddenUntilFound}
                    className={resolveStateClassName({
                        className: collapsibleRowClassName,
                        state: { row, rowIndex },
                    })}
                    {...collapsibleRowAttributes}
                >
                    <CollapsibleRowCell
                        row={row}
                        rowIndex={rowIndex}
                        rowKey={rowKey}
                        columnCount={columnCount}
                        collapsibleRowConfig={collapsibleRowConfig}
                    />
                </CollapsibleRow>
            )}
        </>
    );
}
