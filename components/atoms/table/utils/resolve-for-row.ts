export type ForRow<Value, Row> = Value | ((row: Row, rowIndex: number) => Value);

type ResolveForRowOptions<Value, Row> = {
    value: ForRow<Value, Row>;
    row: Row;
    rowIndex: number;
};

export function resolveForRow<Value, Row>(options: ResolveForRowOptions<Value, Row>) {
    const { value, row, rowIndex } = options;

    return typeof value === 'function' ? (value as (row: Row, rowIndex: number) => Value)(row, rowIndex) : value;
}
