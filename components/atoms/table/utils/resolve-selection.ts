import type { Row } from '../types/row';
import type { TableSelectableConfig } from '../types/table-selectable-config';

export function resolveSelection<R extends Row>(selectable: TableSelectableConfig<R>) {
    const { selectedItems, disabledItems = [] } = selectable;

    return {
        selectedItems: typeof selectedItems === 'function' ? selectedItems() : selectedItems,
        disabledItems: typeof disabledItems === 'function' ? disabledItems() : disabledItems,
    };
}
