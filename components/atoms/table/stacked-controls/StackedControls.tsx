import { dictionary } from '@/dictionary/dictionary';
import { Checkbox } from '../../checkbox/Checkbox';
import type { Row } from '../types/row';
import type { TableColumn } from '../types/table-column';
import type { TableSelectableConfig } from '../types/table-selectable-config';
import type { TableSortConfig } from '../types/table-sort-config';
import { getSelectAllProps } from '../utils/get-select-all-props';
import { SortSelect } from './sort-select/SortSelect';
import css from './StackedControls.module.scss';

type StackedControlsProps<R extends Row, K extends string> = {
    columns: TableColumn<R, K>[];
    rows: R[];
    sortable?: TableSortConfig<K>;
    selectable?: TableSelectableConfig<R>;
};

/** Sorting and "select all" above the stacked rows, because the header that has them is hidden there. */
export function StackedControls<R extends Row, K extends string = string>(props: Readonly<StackedControlsProps<R, K>>) {
    const { columns, rows, sortable, selectable } = props;

    const hasSortableColumns = columns.some(column => column.sortableKey);
    const selectAllProps = selectable ? getSelectAllProps({ rows, selectable }) : null;

    // The header's checkbox already has these, and they can't be on two elements.
    const { id, name, ref, inputRef, actionsRef, ...checkboxProps } = selectAllProps ?? {};

    const sortSelect = sortable && hasSortableColumns && <SortSelect columns={columns} sortable={sortable} />;
    const selectAllCheckbox = selectAllProps && <Checkbox label={dictionary('table.selectAll')} {...checkboxProps} />;

    if (!sortSelect && !selectAllCheckbox) return null;

    return (
        <div className={css.controls}>
            {sortSelect}
            {selectAllCheckbox}
        </div>
    );
}
