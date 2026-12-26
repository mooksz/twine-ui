import type { Row } from '../types/row';
import type { TableSelectableConfig, TableSelectAllPosition } from '../types/table-selectable-config';

type ShouldShowSelectAllCheckboxOptions<R extends Row> = {
    rows: R[];
    selectableConfig: TableSelectableConfig<R>;
    position: TableSelectAllPosition;
};

/** Whether the "select all" checkbox shows at this position: not when none of the rows can be selected. */
export function shouldShowSelectAllCheckbox<R extends Row>(options: ShouldShowSelectAllCheckboxOptions<R>) {
    const { rows, selectableConfig, position } = options;
    const { referenceField, onSelectAll, selectAllPosition = 'top', disabledItems = [] } = selectableConfig;

    const isAtPosition = selectAllPosition === 'both' || selectAllPosition === position;
    const hasSelectableRow = rows.some(row => !disabledItems.includes(row[referenceField]));

    return !!onSelectAll && isAtPosition && hasSelectableRow;
}
