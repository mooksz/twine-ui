import type { ReactNode } from 'react';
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
    sortable?: TableSortConfig<R, K>;
    selectableConfig?: TableSelectableConfig<R>;
    selectAllLabel?: ReactNode;
    loading?: boolean;
};

/** Sorting and "select all" above the stacked rows, because the header that has them is hidden there. */
export function StackedControls<R extends Row, K extends string = string>(props: Readonly<StackedControlsProps<R, K>>) {
    const { stacked, columns, rows, sortable, selectableConfig, selectAllLabel, loading } = props;
    const { hideSortSelect, hideSelectAll, hideControls } = stacked;

    const hasSortableColumns = columns.some(column => column.sortableKey);
    const showSortSelect = sortable && hasSortableColumns && !hideSortSelect;
    const showSelectAll = selectableConfig && !hideSelectAll;

    // The header's checkbox already has these, and they can't be on two elements.
    const { id, name, ref, inputRef, actionsRef, ...checkboxAttributes } =
        selectableConfig?.checkAllCheckboxAttributes ?? {};

    if (hideControls) return null;

    return (
        <div className={css.controls}>
            {showSortSelect && (
                <SortSelect
                    columns={columns.map(({ header, sortableKey, sortLabels }) => ({
                        header,
                        sortableKey,
                        sortLabels,
                    }))}
                    activeSortKey={sortable.activeSortKey}
                    activeSortDirection={sortable.activeSortDirection}
                    urlState={sortable.urlState}
                    onSort={sortable.onSort}
                    loading={loading}
                    label={sortable.sortSelectLabel}
                    attributes={sortable.sortSelectAttributes}
                />
            )}

            {showSelectAll && (
                <SelectAllCheckbox
                    rows={rows}
                    selectableConfig={{ ...selectableConfig, checkAllCheckboxAttributes: checkboxAttributes }}
                    label={selectAllLabel}
                />
            )}
        </div>
    );
}
