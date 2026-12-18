import type { Row } from '../types/row';
import type { TableSelectableConfig } from '../types/table-selectable-config';

type GetSelectAllPropsOptions<R extends Row> = {
    rows: R[];
    selectable: TableSelectableConfig<R>;
};

/**
 * The props of a "select all" Checkbox, for the header and for the stacked layout.
 * `null` when there's nothing to show: no `onSelectAll`, or none of the rows shown can be selected.
 */
export function getSelectAllProps<R extends Row>(options: GetSelectAllPropsOptions<R>) {
    const { rows, selectable } = options;
    const {
        referenceField,
        selectedItems,
        disabledItems = [],
        onSelectAll,
        disabled,
        checkAllCheckboxAttributes,
    } = selectable;
    const { disabled: isCheckboxDisabled, ...checkboxAttributes } = checkAllCheckboxAttributes ?? {};

    const rowKeys = rows.map(row => row[referenceField]);
    const selectableRowKeys = rowKeys.filter(rowKey => !disabledItems.includes(rowKey));

    if (!onSelectAll || !selectableRowKeys.length) return null;

    const isSelected = (rowKey: (typeof rowKeys)[number]) => selectedItems.includes(rowKey);
    const areSomeSelected = selectableRowKeys.some(isSelected);
    const areAllSelected = selectableRowKeys.every(isSelected);

    return {
        checked: areAllSelected,
        indeterminate: areSomeSelected && !areAllSelected,
        disabled: disabled || isCheckboxDisabled,
        onCheckedChange: (checked: boolean) => {
            const changedKeys = selectableRowKeys.filter(rowKey => isSelected(rowKey) !== checked);
            const newSelectedItems = checked
                ? [...selectedItems, ...changedKeys]
                : selectedItems.filter(selectedItem => !changedKeys.includes(selectedItem));

            onSelectAll({ selectedItems: newSelectedItems, changedItems: changedKeys, checked });
        },
        ...checkboxAttributes,
    };
}
