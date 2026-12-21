import type { TableCollapsibleRowConfig } from '../types/table-collapsible-row-config';
import type { TableColumn } from '../types/table-column';
import type { TableSelectableConfig } from '../types/table-selectable-config';
import type { TableSortConfig } from '../types/table-sort-config';
import type { Row } from '../types/row';
import { HeadCell } from './head-cell/HeadCell';
import { SelectAllCell } from './select-all-cell/SelectAllCell';
import { CollapsibleButtonHeadCell } from './collapsible-button-head-cell/CollapsibleButtonHeadCell';

type HeadRowProps<R extends Row, K extends string> = {
    columns: TableColumn<R, K>[];
    rows: R[];
    sortable?: TableSortConfig<K>;
    selectableConfig?: TableSelectableConfig<R>;
    loading?: boolean;
    collapsibleRowConfig?: TableCollapsibleRowConfig<R>;
};

export function HeadRow<R extends Row, K extends string = string>(props: Readonly<HeadRowProps<R, K>>) {
    const { columns, rows, sortable, selectableConfig, loading, collapsibleRowConfig } = props;

    return (
        <tr role="row">
            {selectableConfig && <SelectAllCell rows={rows} selectableConfig={selectableConfig} />}

            {columns.map(column => (
                <HeadCell
                    key={column.alternativeKey ?? column.label}
                    column={column}
                    sortable={sortable}
                    loading={loading}
                />
            ))}

            {collapsibleRowConfig && <CollapsibleButtonHeadCell label={collapsibleRowConfig.columnLabel} />}
        </tr>
    );
}
