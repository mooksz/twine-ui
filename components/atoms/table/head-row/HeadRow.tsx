import { dictionary } from '@/dictionary/dictionary';
import type { TableCollapsibleRowConfig } from '../types/table-collapsible-row-config';
import type { TableColumn } from '../types/table-column';
import type { TableRowActionConfig } from '../types/table-row-action-config';
import type { TableSelectableConfig } from '../types/table-selectable-config';
import type { TableSortConfig } from '../types/table-sort-config';
import type { Row } from '../types/row';
import { HeadCell } from './head-cell/HeadCell';
import { SelectAllCell } from './select-all-cell/SelectAllCell';
import { SrOnlyHeadCell } from './sr-only-head-cell/SrOnlyHeadCell';

type HeadRowProps<R extends Row, K extends string> = {
    columns: TableColumn<R, K>[];
    rows: R[];
    sortable?: TableSortConfig<R, K>;
    selectableConfig?: TableSelectableConfig<R>;
    loading?: boolean;
    collapsibleRowConfig?: TableCollapsibleRowConfig<R>;
    rowActionConfig?: TableRowActionConfig<R>;
};

export function HeadRow<R extends Row, K extends string = string>(props: Readonly<HeadRowProps<R, K>>) {
    const { columns, rows, sortable, selectableConfig, loading, collapsibleRowConfig, rowActionConfig } = props;

    return (
        <tr role="row">
            {selectableConfig && <SelectAllCell rows={rows} selectableConfig={selectableConfig} />}

            {columns.map(column => (
                <HeadCell
                    key={column.alternativeKey ?? column.header}
                    column={column}
                    sortable={sortable}
                    loading={loading}
                />
            ))}

            {collapsibleRowConfig && (
                <SrOnlyHeadCell
                    header={collapsibleRowConfig.header ?? dictionary('table.moreInfo')}
                    attributes={collapsibleRowConfig.headerCellAttributes}
                />
            )}

            {rowActionConfig && (
                <SrOnlyHeadCell
                    header={rowActionConfig.header ?? dictionary('table.view')}
                    attributes={rowActionConfig.headerCellAttributes}
                />
            )}
        </tr>
    );
}
