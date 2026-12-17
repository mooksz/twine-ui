import type { Row } from '../types/row';

type ResolveRowValueOptions<Value, R extends Row> = {
    value: Value | ((row: R, rowIndex: number) => Value);
    row: R;
    rowIndex: number;
};

export function resolveRowValue<Value, R extends Row>(options: ResolveRowValueOptions<Value, R>) {
    const { value, row, rowIndex } = options;

    return typeof value === 'function' ? (value as (row: R, rowIndex: number) => Value)(row, rowIndex) : value;
}
