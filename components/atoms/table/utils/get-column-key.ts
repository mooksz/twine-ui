import type { Row } from '../types/row';
import type { TableColumn } from '../types/table-column';

/** Identifies a column: its `alternativeKey` if it has one, otherwise its `header`. */
export function getColumnKey<R extends Row, K extends string>(column: TableColumn<R, K>) {
    return column.alternativeKey ?? column.header;
}
