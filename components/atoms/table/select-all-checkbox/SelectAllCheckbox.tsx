import { clsx } from 'clsx';
import { dictionary } from '@/dictionary/dictionary';
import { isFunc } from '@/utils/is-func';
import { resolveStateProps } from '@/utils/resolve-state-props';
import { Checkbox } from '../../checkbox/Checkbox';
import type { Row } from '../types/row';
import type { TableSelectableConfig } from '../types/table-selectable-config';
import { shouldShowSelectAllCheckbox } from '../utils/should-show-select-all-checkbox';
import css from './SelectAllCheckbox.module.scss';

type SelectAllCheckboxProps<R extends Row> = {
    rows: R[];
    selectableConfig: TableSelectableConfig<R>;
    /**
     * In the header, the label is visually hidden, and so is the whole checkbox while the header is hidden. Without a
     * checkbox, the header shows a visually hidden "Select" instead of nothing.
     */
    location: 'header' | 'stacked-controls' | 'bottom';
};

export function SelectAllCheckbox<R extends Row>(props: Readonly<SelectAllCheckboxProps<R>>) {
    const { rows, selectableConfig, location } = props;
    const {
        referenceField,
        selectedItems,
        disabledItems = [],
        onSelectAll,
        selectAllPosition = 'top',
        selectAllLabel = dictionary('table.selectAll'),
        disabled,
        checkAllCheckboxAttributes = {},
    } = selectableConfig;
    const isInHeader = location === 'header';
    const position = location === 'bottom' ? 'bottom' : 'top';
    const {
        id,
        name,
        ref,
        inputRef,
        actionsRef,
        disabled: isCheckboxDisabled,
        className,
        ...checkboxAttributes
    } = resolveStateProps({ props: checkAllCheckboxAttributes, state: { position } });

    /*
     * These can't be on two checkboxes, so not every checkbox gets them:
     * - The header's always does.
     * - The bottom one does when it's the only one (`'bottom'`), or when a callback gives it its own.
     * - The one above stacked rows never does: it's in the HTML together with the header's, with the same attributes.
     */
    const uniqueAttributes = { id, name, ref, inputRef, actionsRef };
    const hasUniqueAttributes =
        isInHeader || (location === 'bottom' && (selectAllPosition === 'bottom' || isFunc(checkAllCheckboxAttributes)));

    const rowKeys = rows.map(row => row[referenceField]);
    const selectableRowKeys = rowKeys.filter(rowKey => !disabledItems.includes(rowKey));

    if (!onSelectAll || !shouldShowSelectAllCheckbox({ rows, selectableConfig, position })) {
        return isInHeader ? <span className="sr-only">{dictionary('table.select')}</span> : null;
    }

    const isSelected = (rowKey: (typeof rowKeys)[number]) => selectedItems.includes(rowKey);
    const areSomeSelected = selectableRowKeys.some(isSelected);
    const areAllSelected = selectableRowKeys.every(isSelected);

    return (
        <Checkbox
            label={
                <span className={clsx(isInHeader && 'sr-only')}>
                    {resolveStateProps({
                        props: selectAllLabel,
                        state: { selectedCount: selectedItems.length, position },
                    })}
                </span>
            }
            className={clsx(isInHeader && css.checkbox, className)}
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
            {...(hasUniqueAttributes && uniqueAttributes)}
            {...checkboxAttributes}
        />
    );
}
