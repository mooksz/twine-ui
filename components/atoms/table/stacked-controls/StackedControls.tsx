import { dictionary } from '@/dictionary/dictionary';
import { SelectAllCheckbox } from '../select-all-checkbox/SelectAllCheckbox';
import type { Row } from '../types/row';
import type { TableColumn } from '../types/table-column';
import type { TableSelectableConfig } from '../types/table-selectable-config';
import type { TableSortConfig } from '../types/table-sort-config';
import type { TableStackedConfig } from '../types/table-stacked-config';
import { SortSelect } from './sort-select/SortSelect';
import css from './StackedControls.module.scss';

type StackedControlsProps<R extends Row, K extends string> = {
    stacked: TableStackedConfig;
    columns: TableColumn<R, K>[];
    rows: R[];
    sortable?: TableSortConfig<K>;
    selectable?: TableSelectableConfig<R>;
};

/** Sorting and "select all" above the stacked rows, because the header that has them is hidden there. */
export function StackedControls<R extends Row, K extends string = string>(props: Readonly<StackedControlsProps<R, K>>) {
    const { stacked, columns, rows, sortable, selectable } = props;
    const { hideSortSelect, hideSelectAll, hideControls } = stacked;

    const hasSortableColumns = columns.some(column => column.sortableKey);

    // The header's checkbox already has these, and they can't be on two elements.
    const { id, name, ref, inputRef, actionsRef, ...checkboxAttributes } = selectable?.checkAllCheckboxAttributes ?? {};

    if (hideControls) return null;

    return (
        <div className={css.controls}>
            {!hideSortSelect && sortable && hasSortableColumns && <SortSelect columns={columns} sortable={sortable} />}

            {!hideSelectAll && selectable && (
                <SelectAllCheckbox
                    label={dictionary('table.selectAll')}
                    rows={rows}
                    selectable={{ ...selectable, checkAllCheckboxAttributes: checkboxAttributes }}
                />
            )}
        </div>
    );
}
