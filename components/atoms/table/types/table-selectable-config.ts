import type { ComponentProps, ReactNode } from 'react';
import type { OmitStrict } from '@/types/omit-strict';
import type { StringOrNumberPropertyValues } from '@/types/property-values';
import type { Checkbox } from '../../checkbox/Checkbox';
import type { Row, TableRowState } from './row';
import type { TableCellAttributes, TableHeaderCellAttributes } from './table-column';

type TableCheckboxAttributes = OmitStrict<
    ComponentProps<typeof Checkbox>,
    'label' | 'checked' | 'defaultChecked' | 'indeterminate' | 'onCheckedChange' | 'parent'
>;

/** Without `disabled` and `readOnly`: "select all" only skips rows in `disabledItems`. */
type TableRowCheckboxAttributes = OmitStrict<TableCheckboxAttributes, 'disabled' | 'readOnly'>;

type TableSelectionState = {
    /** All selected items, including disabled rows and rows on other pages. */
    selectedCount: number;
};

export type TableSelectAllPosition = 'top' | 'bottom';

type TableSelectAllState = {
    /** `'top'` is both the checkbox in the header and the one above stacked rows. */
    position: TableSelectAllPosition;
};

type TableSelectAllLabelState = TableSelectionState & TableSelectAllState;

type TableSelectChange<R extends Row, F extends StringOrNumberPropertyValues<R>> = {
    selectedItems: R[F][];
    changedItem: R[F];
    checked: boolean;
};

type TableSelectAllChange<R extends Row, F extends StringOrNumberPropertyValues<R>> = {
    selectedItems: R[F][];
    changedItems: R[F][];
    checked: boolean;
};

type TableSelectableFieldConfig<R extends Row, F extends StringOrNumberPropertyValues<R>> = {
    /** The row field whose value identifies a row in `selectedItems` and `disabledItems`. */
    referenceField: F;
    selectedItems: R[F][];
    onSelect: (change: TableSelectChange<R, F>) => void;
    /**
     * Shows the "select all" checkbox where `selectAllPosition` puts it, unless none of the rows shown can be selected.
     * `changedItems` are the rows it just ticked or cleared, without disabled rows.
     */
    onSelectAll?: (change: TableSelectAllChange<R, F>) => void;
    /**
     * Where the "select all" checkbox shows, `'top'` by default: in the header, or above the rows while they're stacked.
     * `'bottom'` is the first row of the footer, also while the rows are stacked.
     */
    selectAllPosition?: TableSelectAllPosition | 'both';
    /**
     * The label of the "select all" checkbox, "Select all" by default: hidden in the header, visible everywhere else.
     * It's inside a `<label>`, so don't put a link or button in it.
     */
    selectAllLabel?: ReactNode | ((state: TableSelectAllLabelState) => ReactNode);
    /**
     * Has a screen reader read out how many items are selected when the selection changes, `true` by default.
     * Turn it off when the page announces the count itself, or it's read out twice.
     */
    announceSelectedCount?: boolean;
    /** The text of that announcement, "{count} selected" by default. To put the count in your own text, pass a callback. */
    selectedCountLabel?: string | ((state: TableSelectionState) => string);
    /** The rows that can't be selected. "Select all" skips them. */
    disabledItems?: R[F][];
    /** Disables every checkbox without changing what it shows, e.g. while the page saves. */
    disabled?: boolean;
    /** The hidden text of each row's checkbox, before the row's name: "Select" by default. */
    rowCheckboxLabel?: string;
    rowCheckboxAttributes?: TableRowCheckboxAttributes | ((state: TableRowState<R>) => TableRowCheckboxAttributes);
    /**
     * Go to every "select all" checkbox, except `id`, `name` and the refs: only one gets those, the header's or, with
     * `selectAllPosition: 'bottom'`, the one at the bottom. With a callback, the top and the bottom both get them, so use
     * `position` to give each its own.
     */
    checkAllCheckboxAttributes?: TableCheckboxAttributes | ((state: TableSelectAllState) => TableCheckboxAttributes);
    headerCellAttributes?: TableHeaderCellAttributes;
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
    [F in StringOrNumberPropertyValues<R>]: TableSelectableFieldConfig<R, F>;
}[StringOrNumberPropertyValues<R>];
