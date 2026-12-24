import type { Row } from '../types/row';
import type { TableSelectableConfig } from '../types/table-selectable-config';

type GetSelectableRowKeysOptions<R extends Row> = {
    rows: R[];
    selectableConfig: TableSelectableConfig<R>;
};

/** The `referenceField` values of the rows that aren't disabled: the ones "select all" changes. */
export function getSelectableRowKeys<R extends Row>(options: GetSelectableRowKeysOptions<R>) {
    const { rows, selectableConfig } = options;
    const { referenceField, disabledItems = [] } = selectableConfig;

    return rows.map(row => row[referenceField]).filter(rowKey => !disabledItems.includes(rowKey));
}
