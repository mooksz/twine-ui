import type { Row } from '../types/row';

type RowCallback<Value, R extends Row> = (row: R, rowIndex: number) => Value;

type ResolveRowValueOptions<Value, R extends Row> = {
    value: Value | RowCallback<Value, R>;
    row: R;
    rowIndex: number;
};

export function resolveRowValue<Value, R extends Row>(options: ResolveRowValueOptions<Value, R>) {
    const { value, row, rowIndex } = options;

    if (typeof value !== 'function') return value;

    const callback = value as RowCallback<Value, R>;

    return callback(row, rowIndex);
}
