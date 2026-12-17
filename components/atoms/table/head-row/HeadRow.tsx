import type { TableColumn } from '../types/table-column';
import type { Row } from '../types/row';
import { HeadCell } from './head-cell/HeadCell';

type HeadRowProps<R extends Row> = {
    columns: TableColumn<R>[];
};

export function HeadRow<R extends Row>(props: Readonly<HeadRowProps<R>>) {
    const { columns } = props;

    return (
        <tr>
            {columns.map(column => (
                <HeadCell key={column.alternativeKey ?? column.label} column={column} />
            ))}
        </tr>
    );
}
