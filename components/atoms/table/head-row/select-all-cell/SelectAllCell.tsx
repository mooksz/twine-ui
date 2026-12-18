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
    const { referenceField, onSelect, checkAllCheckboxAttributes, checkAllCellAttributes } = selectable;
    const { disabled, ...checkboxAttributes } = checkAllCheckboxAttributes ?? {};
    const { className, ...cellAttributes } = checkAllCellAttributes ?? {};

    const { selectedItems, disabledItems, areAllDisabled } = resolveSelection(selectable);
    const rowKeys = rows.map(row => String(row[referenceField]));
    const enabledKeys = areAllDisabled ? [] : rowKeys.filter(rowKey => !disabledItems.includes(rowKey));

    // Disabled rows only count when there are no enabled ones.
    const countedKeys = enabledKeys.length ? enabledKeys : rowKeys;
    const areSomeSelected = countedKeys.some(key => selectedItems.includes(key));
    const areAllSelected = areSomeSelected && countedKeys.every(key => selectedItems.includes(key));

    function onCheckedChangeSelectAllCheckbox(checked: boolean) {
        const newSelectedItems = checked
            ? [...new Set([...selectedItems, ...enabledKeys])]
            : selectedItems.filter(selectedItem => !enabledKeys.includes(selectedItem));

        onSelect(newSelectedItems, '*', checked);
    }

    return (
        <th scope="col" className={clsx(css.cell, className)} {...cellAttributes}>
            <Checkbox
                label={<span className="sr-only">{dictionary('table.selectAll')}</span>}
                checked={areAllSelected}
                indeterminate={areSomeSelected && !areAllSelected}
                disabled={disabled || !enabledKeys.length}
                onCheckedChange={onCheckedChangeSelectAllCheckbox}
                {...checkboxAttributes}
            />
        </th>
    );
}
