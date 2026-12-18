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
    // The rows that can be selected: "select all" only ticks and clears these.
    const enabledKeys = areAllDisabled ? [] : rowKeys.filter(rowKey => !disabledItems.includes(rowKey));

    /*
     * The rows that decide if "select all" shows a tick, a dash or nothing:
     * the enabled rows, or all rows when every row is disabled.
     */
    const checkboxStateKeys = enabledKeys.length ? enabledKeys : rowKeys;
    const areSomeSelected = checkboxStateKeys.some(key => selectedItems.includes(key));
    const areAllSelected = areSomeSelected && checkboxStateKeys.every(key => selectedItems.includes(key));

    return (
        <th scope="col" className={clsx(css.cell, className)} {...cellAttributes}>
            {onSelectAll ? (
                <Checkbox
                    label={<span className="sr-only">{dictionary('table.selectAll')}</span>}
                    checked={areAllSelected}
                    indeterminate={areSomeSelected && !areAllSelected}
                    disabled={disabled || !enabledKeys.length}
                    onCheckedChange={checked => {
                        const changedKeys = enabledKeys.filter(key => selectedItems.includes(key) !== checked);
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
