import type { TableColumn } from '../types/table-column';
import type { TableSelectableConfig } from '../types/table-selectable-config';
import type { TableSortConfig } from '../types/table-sort-config';
import type { Row } from '../types/row';
import { HeadCell } from './head-cell/HeadCell';
import { SelectAllCell } from './select-all-cell/SelectAllCell';
import { ToggleHeadCell } from './toggle-head-cell/ToggleHeadCell';

type HeadRowProps<R extends Row, K extends string> = {
    columns: TableColumn<R, K>[];
    rows: R[];
    sortable?: TableSortConfig<K>;
    selectable?: TableSelectableConfig<R>;
    loading?: boolean;
    isCollapsible?: boolean;
};

export function HeadRow<R extends Row, K extends string = string>(props: Readonly<HeadRowProps<R, K>>) {
    const { columns, rows, sortable, selectable, loading, isCollapsible } = props;

    return (
        <tr role="row">
            {selectable && <SelectAllCell rows={rows} selectable={selectable} />}

            {columns.map(column => (
                <HeadCell
                    key={column.alternativeKey ?? column.label}
                    column={column}
                    sortable={sortable}
                    loading={loading}
                />
            ))}

            {isCollapsible && <ToggleHeadCell />}
        </tr>
    );
}
