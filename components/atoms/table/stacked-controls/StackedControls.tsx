import { dictionary } from '@/dictionary/dictionary';
import { SelectAllCheckbox } from '../select-all-checkbox/SelectAllCheckbox';
import type { Row } from '../types/row';
import type { TableColumn } from '../types/table-column';
import type { TableSelectableConfig } from '../types/table-selectable-config';
import type { TableSortConfig } from '../types/table-sort-config';
import { SortSelect } from './sort-select/SortSelect';
import css from './StackedControls.module.scss';

type StackedControlsProps<R extends Row, K extends string> = {
    columns: TableColumn<R, K>[];
    rows: R[];
    sortable?: TableSortConfig<K>;
    selectable?: TableSelectableConfig<R>;
    hideSortSelect?: boolean;
};

/** Sorting and "select all" above the stacked rows, because the header that has them is hidden there. */
export function StackedControls<R extends Row, K extends string = string>(props: Readonly<StackedControlsProps<R, K>>) {
    const { columns, rows, sortable, selectable, hideSortSelect } = props;

    const hasSortableColumns = columns.some(column => column.sortableKey);

    // The header's checkbox already has these, and they can't be on two elements.
    const { id, name, ref, inputRef, actionsRef, ...checkboxAttributes } = selectable?.checkAllCheckboxAttributes ?? {};

    return (
        <div className={css.controls}>
            {!hideSortSelect && sortable && hasSortableColumns && <SortSelect columns={columns} sortable={sortable} />}

            {selectable && (
                <SelectAllCheckbox
                    label={dictionary('table.selectAll')}
                    rows={rows}
                    selectable={{ ...selectable, checkAllCheckboxAttributes: checkboxAttributes }}
                />
            )}
        </div>
    );
}
