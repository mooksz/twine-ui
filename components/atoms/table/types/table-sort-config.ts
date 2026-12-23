import type { ComponentProps } from 'react';
import type { DataAttributes } from '@/types/data-attributes';
import type { SortDirection } from '@/types/sort-direction';
import type { Button } from '../../button/Button';
import type { Select } from '../../select/Select';
import type { Option } from '../../select/types/options';
import type { Row } from './row';
import type { TableColumn } from './table-column';

/** What the table sets itself: what makes sorting work, and the button's content and look. */
type TableSortButtonOwnAttributes =
    | 'children'
    | 'disabled'
    | 'focusableWhenDisabled'
    | 'icon'
    | 'iconOnly'
    | 'iconPosition'
    | 'loading'
    | 'nativeButton'
    | 'onClick'
    | 'render'
    | 'variant';

/** `never`, because TypeScript doesn't report a prop that's only left out when a callback returns it. */
type TableSortButtonAttributes = Omit<ComponentProps<typeof Button>, TableSortButtonOwnAttributes> &
    Partial<Record<TableSortButtonOwnAttributes, never>> &
    DataAttributes;

/** Without what makes sorting work: the table sets that itself. */
type TableSortSelectAttributes = Omit<
    ComponentProps<typeof Select<Option, string>>,
    'clearable' | 'defaultValue' | 'items' | 'multiple' | 'onValueChange' | 'options' | 'readOnly' | 'value'
> &
    DataAttributes;

export type TableSortConfig<R extends Row, K extends string = string> = {
    /** `null` when the table isn't sorted by a column yet. */
    activeSortKey: K | null;
    activeSortDirection: SortDirection | null;
    onSort: (change: { sortKey: K; direction: SortDirection }) => void;
    /** For the sort buttons in the header. An object goes to every button, so give an `id` with a callback. */
    sortButtonAttributes?:
        TableSortButtonAttributes | ((state: { column: TableColumn<R, K> }) => TableSortButtonAttributes);
    /** For the "Sort by" Select above stacked rows. */
    sortSelectAttributes?: TableSortSelectAttributes;
};
