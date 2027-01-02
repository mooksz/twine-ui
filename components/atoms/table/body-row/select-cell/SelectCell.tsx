'use client';

import { clsx } from 'clsx';
import { useId } from 'react';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import { resolveStateProps } from '@/utils/resolve-state-props';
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
    /** In a stacked row, above the data instead of beside it. */
    isOnOwnLine?: boolean;
};

export function SelectCell<R extends Row>(props: Readonly<SelectCellProps<R>>) {
    const { t } = useDictionary();
    const { row, rowIndex, selectableConfig, rowNameIds, isOnOwnLine } = props;
    const {
        referenceField,
        selectedItems,
        disabledItems = [],
        onSelect,
        disabled,
        rowCheckboxLabel = t('table.select'),
        rowCheckboxAttributes,
        cellAttributes,
    } = selectableConfig;
    const labelId = useId();

    const { className, ...attributes } = resolveStateProps({ props: cellAttributes, state: { row, rowIndex } }) ?? {};
    const { className: checkboxClassName, ...checkboxAttributes } =
        resolveStateProps({ props: rowCheckboxAttributes, state: { row, rowIndex } }) ?? {};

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
            className={clsx(
                css.cell,
                isOnOwnLine && css['on-own-line'],
                resolveStateClassName({ className, state: { row, rowIndex } }),
            )}
            {...attributes}
        >
            <Checkbox
                label={
                    <span id={labelId} className="sr-only">
                        {rowCheckboxLabel}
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
