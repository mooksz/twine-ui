import { clsx } from 'clsx';
import { dictionary } from '@/dictionary/dictionary';
import { Checkbox } from '../../../checkbox/Checkbox';
import type { Row } from '../../types/row';
import type { TableSelectableConfig } from '../../types/table-selectable-config';
import { resolveSelection } from '../../utils/resolve-selection';
import css from './SelectAllCell.module.scss';

type SelectAllCellProps<R extends Row> = {
    rows: R[];
    selectable: TableSelectableConfig<R>;
};

export function SelectAllCell<R extends Row>(props: Readonly<SelectAllCellProps<R>>) {
    const { rows, selectable } = props;
    const { referenceField, onSelectAll, checkAllCheckboxAttributes, checkAllCellAttributes } = selectable;
    const { disabled, ...checkboxAttributes } = checkAllCheckboxAttributes ?? {};
    const { className, ...cellAttributes } = checkAllCellAttributes ?? {};

    const { selectedItems, disabledItems, areAllDisabled } = resolveSelection(selectable);
    const rowKeys = rows.map(row => row[referenceField]);
    const selectableRowKeys = areAllDisabled ? [] : rowKeys.filter(rowKey => !disabledItems.includes(rowKey));

    const isSelected = (rowKey: (typeof rowKeys)[number]) => selectedItems.includes(rowKey);
    const hasRows = rows.length > 0;
    const areAllRowsDisabled = selectableRowKeys.length === 0;

    /*
     * We base this on all rows, even the disabled ones: if only a disabled row is selected,
     * some rows are still selected.
     */
    const areSomeSelected = rowKeys.some(isSelected);

    /*
     * If all rows are disabled, we base the state on which rows are selected, even though they
     * are disabled. Otherwise, we base it on the rows that are selectable.
     */
    const areAllSelected = areAllRowsDisabled ? rowKeys.every(isSelected) : selectableRowKeys.every(isSelected);

    return (
        <th scope="col" className={clsx(css.cell, className)} {...cellAttributes}>
            {onSelectAll ? (
                <Checkbox
                    label={<span className="sr-only">{dictionary('table.selectAll')}</span>}
                    checked={hasRows && areAllSelected}
                    indeterminate={areSomeSelected && !areAllSelected}
                    disabled={disabled || areAllRowsDisabled}
                    onCheckedChange={checked => {
                        const changedKeys = selectableRowKeys.filter(rowKey => isSelected(rowKey) !== checked);
                        const newSelectedItems = checked
                            ? [...selectedItems, ...changedKeys]
                            : selectedItems.filter(selectedItem => !changedKeys.includes(selectedItem));

                        onSelectAll({ selectedItems: newSelectedItems, changedItems: changedKeys, checked });
                    }}
                    {...checkboxAttributes}
                />
            ) : (
                <span className="sr-only">{dictionary('table.select')}</span>
            )}
        </th>
    );
}
