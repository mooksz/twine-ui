import { clsx } from 'clsx';
import { useId } from 'react';
import { dictionary } from '@/dictionary/dictionary';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import { Checkbox } from '../../../checkbox/Checkbox';
import type { Row } from '../../types/row';
import type { TableSelectableConfig } from '../../types/table-selectable-config';
import { resolveSelection } from '../../utils/resolve-selection';
import css from './SelectCell.module.scss';

type SelectCellProps<R extends Row> = {
    row: R;
    rowIndex: number;
    selectable: TableSelectableConfig<R>;
    /** The ids of the elements that name the row. */
    rowNameIds?: string;
    /** The row's own `aria-label`, for a row that isn't named by `rowNameIds`. */
    rowLabel?: string;
};

export function SelectCell<R extends Row>(props: Readonly<SelectCellProps<R>>) {
    const { row, rowIndex, selectable, rowNameIds, rowLabel } = props;
    const { referenceField, onSelect, disabled, rowCheckboxAttributes, cellAttributes } = selectable;
    const labelId = useId();

    const { className, ...attributes } =
        (typeof cellAttributes === 'function' ? cellAttributes({ row, rowIndex }) : cellAttributes) ?? {};
    const checkboxAttributes =
        typeof rowCheckboxAttributes === 'function' ? rowCheckboxAttributes({ row, rowIndex }) : rowCheckboxAttributes;

    const { selectedItems, disabledItems } = resolveSelection(selectable);
    const rowKey = row[referenceField];

    function onCheckedChangeRowCheckbox(checked: boolean) {
        const newSelectedItems = checked
            ? [...selectedItems, rowKey]
            : selectedItems.filter(selectedItem => selectedItem !== rowKey);

        onSelect({ selectedItems: newSelectedItems, changedItem: rowKey, checked });
    }

    return (
        <td className={clsx(css.cell, resolveStateClassName({ className, state: { row, rowIndex } }))} {...attributes}>
            <Checkbox
                label={
                    <span id={labelId} className="sr-only">
                        {dictionary('table.select')} {rowLabel}
                    </span>
                }
                aria-labelledby={rowNameIds ? `${labelId} ${rowNameIds}` : labelId}
                checked={selectedItems.includes(rowKey)}
                disabled={disabled || disabledItems.includes(rowKey)}
                onCheckedChange={onCheckedChangeRowCheckbox}
                {...checkboxAttributes}
            />
        </td>
    );
}
