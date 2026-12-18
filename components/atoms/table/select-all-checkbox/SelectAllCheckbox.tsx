import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import { Checkbox } from '../../checkbox/Checkbox';
import type { Row } from '../types/row';
import type { TableSelectableConfig } from '../types/table-selectable-config';

type SelectAllCheckboxProps<R extends Row> = {
    label: ReactNode;
    rows: R[];
    selectable: TableSelectableConfig<R>;
    /** Shown instead of the checkbox without `onSelectAll`, or when none of the rows shown can be selected. */
    fallback?: ReactNode;
    className?: string;
};

export function SelectAllCheckbox<R extends Row>(props: Readonly<SelectAllCheckboxProps<R>>) {
    const { label, rows, selectable, fallback, className } = props;
    const {
        referenceField,
        selectedItems,
        disabledItems = [],
        onSelectAll,
        disabled,
        checkAllCheckboxAttributes,
    } = selectable;
    const {
        disabled: isCheckboxDisabled,
        className: checkboxClassName,
        ...checkboxAttributes
    } = checkAllCheckboxAttributes ?? {};

    const rowKeys = rows.map(row => row[referenceField]);
    const selectableRowKeys = rowKeys.filter(rowKey => !disabledItems.includes(rowKey));

    if (!onSelectAll || !selectableRowKeys.length) return fallback;

    const isSelected = (rowKey: (typeof rowKeys)[number]) => selectedItems.includes(rowKey);
    const areSomeSelected = selectableRowKeys.some(isSelected);
    const areAllSelected = selectableRowKeys.every(isSelected);

    return (
        <Checkbox
            label={label}
            className={clsx(className, checkboxClassName)}
            checked={areAllSelected}
            indeterminate={areSomeSelected && !areAllSelected}
            disabled={disabled || isCheckboxDisabled}
            onCheckedChange={checked => {
                const changedKeys = selectableRowKeys.filter(rowKey => isSelected(rowKey) !== checked);
                const newSelectedItems = checked
                    ? [...selectedItems, ...changedKeys]
                    : selectedItems.filter(selectedItem => !changedKeys.includes(selectedItem));

                onSelectAll({ selectedItems: newSelectedItems, changedItems: changedKeys, checked });
            }}
            {...checkboxAttributes}
        />
    );
}
