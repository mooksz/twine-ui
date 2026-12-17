import type { TableColumn } from '../types/table-column';
import type { Row } from '../types/row';

type ColGroupProps<R extends Row> = {
    columns: TableColumn<R>[];
};

export function ColGroup<R extends Row>(props: Readonly<ColGroupProps<R>>) {
    const { columns } = props;

    return (
        <colgroup>
            {columns.map(column => (
                <col key={column.alternativeKey ?? column.label} style={{ width: column.width }} />
            ))}
        </colgroup>
    );
}
