import type { TableColumn } from '../types/table-column';
import type { TableSortConfig } from '../types/table-sort-config';
import type { Row } from '../types/row';
import { HeadCell } from './head-cell/HeadCell';

type HeadRowProps<R extends Row, K extends string | null> = {
    columns: TableColumn<R, K>[];
    sortable?: TableSortConfig<K>;
};

export function HeadRow<R extends Row, K extends string | null = string | null>(props: Readonly<HeadRowProps<R, K>>) {
    const { columns, sortable } = props;

    return (
        <tr>
            {columns.map(column => (
                <HeadCell key={column.alternativeKey ?? column.label} column={column} sortable={sortable} />
            ))}
        </tr>
    );
}
