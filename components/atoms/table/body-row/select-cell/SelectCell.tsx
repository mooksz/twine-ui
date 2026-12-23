import { clsx } from 'clsx';
import { useId } from 'react';
import { dictionary } from '@/dictionary/dictionary';
import { isFunc } from '@/utils/is-func';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import { Checkbox } from '../../../checkbox/Checkbox';
import type { Row } from '../../types/row';
import type { TableSelectableConfig } from '../../types/table-selectable-config';
import css from './SelectCell.module.scss';

type SelectCellProps<R extends Row> = {
    row: R;
    rowIndex: number;
    selectableConfig: TableSelectableConfig<R>;
    /** The ids of the elements that name the row. */
    rowNameIds: string;
};

export function SelectCell<R extends Row>(props: Readonly<SelectCellProps<R>>) {
    const { row, rowIndex, selectableConfig, rowNameIds } = props;
    const {
        referenceField,
        selectedItems,
        disabledItems = [],
        onSelect,
        disabled,
        rowCheckboxAttributes,
        cellAttributes,
    } = selectableConfig;
    const labelId = useId();

    const { className, ...attributes } =
        (isFunc(cellAttributes) ? cellAttributes({ row, rowIndex }) : cellAttributes) ?? {};
    const { className: checkboxClassName, ...checkboxAttributes } =
        (isFunc(rowCheckboxAttributes) ? rowCheckboxAttributes({ row, rowIndex }) : rowCheckboxAttributes) ?? {};

    const rowKey = row[referenceField];

    function onCheckedChangeRowCheckbox(checked: boolean) {
        const newSelectedItems = checked
            ? [...selectedItems, rowKey]
            : selectedItems.filter(selectedItem => selectedItem !== rowKey);

        onSelect({ selectedItems: newSelectedItems, changedItem: rowKey, checked });
    }

    return (
        <td
            role="cell"
            className={clsx(css.cell, resolveStateClassName({ className, state: { row, rowIndex } }))}
            {...attributes}
        >
            <Checkbox
                label={
                    <span id={labelId} className="sr-only">
                        {dictionary('table.select')}
                    </span>
                }
                className={clsx(css.checkbox, checkboxClassName)}
                aria-labelledby={`${labelId} ${rowNameIds}`}
                checked={selectedItems.includes(rowKey)}
                disabled={disabled || disabledItems.includes(rowKey)}
                onCheckedChange={onCheckedChangeRowCheckbox}
                {...checkboxAttributes}
            />
        </td>
    );
}
