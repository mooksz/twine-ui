import { clsx } from 'clsx';
import { dictionary } from '@/dictionary/dictionary';
import { Checkbox } from '../../checkbox/Checkbox';
import type { Row } from '../types/row';
import type { TableSelectableConfig } from '../types/table-selectable-config';
import css from './SelectAllCheckbox.module.scss';

type SelectAllCheckboxProps<R extends Row> = {
    rows: R[];
    selectable: TableSelectableConfig<R>;
    /** Hides the label visually. Without a checkbox, a hidden text still names the column. */
    isInHeader?: boolean;
};

export function SelectAllCheckbox<R extends Row>(props: Readonly<SelectAllCheckboxProps<R>>) {
    const { rows, selectable, isInHeader } = props;
    const {
        referenceField,
        selectedItems,
        disabledItems = [],
        onSelectAll,
        disabled,
        checkAllCheckboxAttributes,
    } = selectable;
    const { disabled: isCheckboxDisabled, className, ...checkboxAttributes } = checkAllCheckboxAttributes ?? {};

    const rowKeys = rows.map(row => row[referenceField]);
    const selectableRowKeys = rowKeys.filter(rowKey => !disabledItems.includes(rowKey));

    if (!onSelectAll || !selectableRowKeys.length) {
        return isInHeader ? <span className="sr-only">{dictionary('table.select')}</span> : null;
    }

    const isSelected = (rowKey: (typeof rowKeys)[number]) => selectedItems.includes(rowKey);
    const areSomeSelected = selectableRowKeys.some(isSelected);
    const areAllSelected = selectableRowKeys.every(isSelected);

    return (
        <Checkbox
            label={
                <span className={clsx(isInHeader && [css['header-label'], 'sr-only'])}>
                    {dictionary('table.selectAll')}
                </span>
            }
            className={clsx(isInHeader && css['header-checkbox'], className)}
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
