import type { ComponentProps } from 'react';
import type { StringOrNumberPropertyValues } from '@/types/property-values';
import type { Checkbox } from '../../checkbox/Checkbox';
import type { Row, TableRowState } from './row';
import type { TableCellAttributes } from './table-column';

type TableCheckboxAttributes = Omit<
    ComponentProps<typeof Checkbox>,
    'label' | 'checked' | 'defaultChecked' | 'indeterminate' | 'onCheckedChange' | 'parent'
>;

/** Without `disabled` and `readOnly`: "select all" only skips rows in `disabledItems`. */
type TableRowCheckboxAttributes = Omit<TableCheckboxAttributes, 'disabled' | 'readOnly'>;

type TableSelectableFieldConfig<R extends Row, K extends StringOrNumberPropertyValues<R>> = {
    /** The row field whose value identifies a row in `selectedItems` and `disabledItems`. */
    referenceField: K;
    selectedItems: R[K][] | (() => R[K][]);
    onSelect: (change: { selectedItems: R[K][]; changedItem: R[K]; checked: boolean }) => void;
    /**
     * Shows the "select all" checkbox in the header, unless none of the rows shown can be selected.
     * `changedItems` are the rows it just ticked or cleared, without disabled rows.
     */
    onSelectAll?: (change: { selectedItems: R[K][]; changedItems: R[K][]; checked: boolean }) => void;
    /** The rows that can't be selected. "Select all" skips them. */
    disabledItems?: R[K][] | (() => R[K][]);
    /** Disables every checkbox without changing what it shows, e.g. while the page saves. */
    disabled?: boolean;
    rowCheckboxAttributes?: TableRowCheckboxAttributes | ((state: TableRowState<R>) => TableRowCheckboxAttributes);
    checkAllCheckboxAttributes?: TableCheckboxAttributes;
    checkAllCellAttributes?: ComponentProps<'th'>;
    cellAttributes?: TableCellAttributes<R> | ((state: TableRowState<R>) => TableCellAttributes<R>);
};

/**
 * One config per string or number field, so the items get the type of the chosen `referenceField`.
 * For rows with `id: number` and `name: string`:
 *
 * | { referenceField: 'id'; selectedItems: number[]; … }
 * | { referenceField: 'name'; selectedItems: string[]; … }
 */
export type TableSelectableConfig<R extends Row> = {
    [K in StringOrNumberPropertyValues<R>]: TableSelectableFieldConfig<R, K>;
}[StringOrNumberPropertyValues<R>];
