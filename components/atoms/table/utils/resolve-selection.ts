import type { Row } from '../types/row';
import type { TableSelectableConfig } from '../types/table-selectable-config';

export function resolveSelection<R extends Row>(selectable: TableSelectableConfig<R>) {
    const { selectedItems, disabledItems } = selectable;
    const resolvedDisabledItems = typeof disabledItems === 'function' ? disabledItems() : disabledItems;

    return {
        selectedItems: typeof selectedItems === 'function' ? selectedItems() : selectedItems,
        disabledItems: Array.isArray(resolvedDisabledItems) ? resolvedDisabledItems : [],
        areAllDisabled: resolvedDisabledItems === true,
    };
}
