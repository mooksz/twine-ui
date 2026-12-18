import type { ComponentProps } from 'react';
import type { StringOrNumberPropertyValues } from '@/types/property-values';
import type { Checkbox } from '../../checkbox/Checkbox';
import type { Row, TableRowState } from './row';
import type { TableCellAttributes } from './table-column';

type TableCheckboxAttributes = Omit<
    ComponentProps<typeof Checkbox>,
    'label' | 'checked' | 'defaultChecked' | 'indeterminate' | 'onCheckedChange' | 'parent'
>;

type TableRowCheckboxAttributes = Omit<TableCheckboxAttributes, 'disabled' | 'readOnly'>;

export type TableSelectableConfig<R extends Row> = {
    /** The row field whose value, as a string, identifies a row in `selectedItems` and `disabledItems`. */
    referenceField: StringOrNumberPropertyValues<R>;
    selectedItems: string[] | (() => string[]);
    /** `changedItem` is the row's key, or `'*'` for the "select all" checkbox. */
    onSelect: (selectedItems: string[], changedItem: string, checked: boolean) => void;
    /** `true` disables every checkbox, "select all" included. */
    disabledItems?: string[] | (() => string[]) | boolean;
    rowCheckboxAttributes?: TableRowCheckboxAttributes | ((state: TableRowState<R>) => TableRowCheckboxAttributes);
    checkAllCheckboxAttributes?: TableCheckboxAttributes;
    checkAllCellAttributes?: ComponentProps<'th'>;
    cellAttributes?: TableCellAttributes<R> | ((state: TableRowState<R>) => TableCellAttributes<R>);
};
