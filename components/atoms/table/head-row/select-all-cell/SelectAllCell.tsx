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
    const { referenceField, onSelect, checkAllCheckboxAttributes } = selectable;
    const { disabled, ...checkboxAttributes } = checkAllCheckboxAttributes ?? {};

    const { selectedItems, disabledItems, areAllDisabled } = resolveSelection(selectable);
    const rowItems = rows.map(row => String(row[referenceField]));
    const enabledItems = areAllDisabled ? [] : rowItems.filter(rowItem => !disabledItems.includes(rowItem));

    // Disabled rows only count when there are no enabled ones.
    const countedItems = enabledItems.length ? enabledItems : rowItems;
    const areSomeSelected = countedItems.some(item => selectedItems.includes(item));
    const areAllSelected = areSomeSelected && countedItems.every(item => selectedItems.includes(item));

    function onCheckedChangeAll(checked: boolean) {
        const newSelectedItems = checked
            ? [...new Set([...selectedItems, ...enabledItems])]
            : selectedItems.filter(selectedItem => !enabledItems.includes(selectedItem));

        onSelect(newSelectedItems, '*', checked);
    }

    return (
        <th scope="col" className={css.cell}>
            <Checkbox
                label={<span className="sr-only">{dictionary('table.selectAll')}</span>}
                checked={areAllSelected}
                indeterminate={areSomeSelected && !areAllSelected}
                disabled={disabled || !enabledItems.length}
                onCheckedChange={onCheckedChangeAll}
                {...checkboxAttributes}
            />
        </th>
    );
}
