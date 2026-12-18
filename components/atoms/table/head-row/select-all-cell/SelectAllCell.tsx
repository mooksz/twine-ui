import { clsx } from 'clsx';
import { dictionary } from '@/dictionary/dictionary';
import { Checkbox } from '../../../checkbox/Checkbox';
import type { Row } from '../../types/row';
import type { TableSelectableConfig } from '../../types/table-selectable-config';
import css from './SelectAllCell.module.scss';

type SelectAllCellProps<R extends Row> = {
    rows: R[];
    selectable: TableSelectableConfig<R>;
};

export function SelectAllCell<R extends Row>(props: Readonly<SelectAllCellProps<R>>) {
    const { rows, selectable } = props;
    const {
        referenceField,
        selectedItems,
        disabledItems = [],
        onSelectAll,
        disabled,
        checkAllCheckboxAttributes,
        checkAllCellAttributes,
    } = selectable;
    const { disabled: isCheckboxDisabled, ...checkboxAttributes } = checkAllCheckboxAttributes ?? {};
    const { className, ...cellAttributes } = checkAllCellAttributes ?? {};

    const rowKeys = rows.map(row => row[referenceField]);
    const selectableRowKeys = rowKeys.filter(rowKey => !disabledItems.includes(rowKey));

    const isSelected = (rowKey: (typeof rowKeys)[number]) => selectedItems.includes(rowKey);
    const hasSelectableRows = selectableRowKeys.length > 0;
    const areSomeSelected = selectableRowKeys.some(isSelected);
    const areAllSelected = selectableRowKeys.every(isSelected);

    return (
        <th role="columnheader" scope="col" className={clsx(css.cell, className)} {...cellAttributes}>
            {onSelectAll && hasSelectableRows ? (
                <Checkbox
                    label={<span className="sr-only">{dictionary('table.selectAll')}</span>}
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
            ) : (
                <span className="sr-only">{dictionary('table.select')}</span>
            )}
        </th>
    );
}
