import type { ComponentProps } from 'react';
import type { OmitStrict } from '@/types/omit-strict';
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

export type TableSortButtonAttributes = OmitStrict<ComponentProps<typeof Button>, TableSortButtonOwnAttributes>;

/** Without what makes sorting work: the table sets that itself. */
export type TableSortSelectAttributes = OmitStrict<
    ComponentProps<typeof Select<Option, string>>,
    'clearable' | 'defaultValue' | 'items' | 'multiple' | 'onValueChange' | 'options' | 'readOnly' | 'value'
>;

export type TableSortChange<K extends string = string> = { sortKey: K; direction: SortDirection };

type TableSortUrlStateOptions = {
    /** Also re-renders the page from the server, for a page that sorts there. Off by default: then only the URL changes. */
    refreshPage?: boolean;
    /** The search param for the sorted column, `sortBy` by default. Give each table on a page its own params. */
    sortByParam?: string;
    /** The search param for the direction, `sortDirection` by default. */
    sortDirectionParam?: string;
};

export type TableSortUrlState = boolean | TableSortUrlStateOptions;

type TableSortWithUrlStateProps<K extends string> = {
    /**
     * Saves the sort in the URL's search params on every sort, with the browser's Back button unaffected.
     * The table doesn't read them: the page does, and passes them on as `activeSortKey` and `activeSortDirection`.
     */
    urlState: true | TableSortUrlStateOptions;
    onSort?: (change: TableSortChange<K>) => void;
};

type TableSortWithoutUrlStateProps<K extends string> = {
    urlState?: false;
    onSort: (change: TableSortChange<K>) => void;
};

type TableSortHandlingProps<K extends string> = TableSortWithUrlStateProps<K> | TableSortWithoutUrlStateProps<K>;

type TableSortButtonState<R extends Row, K extends string> = { column: TableColumn<R, K> };

export type TableSortConfig<R extends Row, K extends string = string> = TableSortHandlingProps<K> & {
    /** `null` when the table isn't sorted by a column yet. */
    activeSortKey: string | null;
    activeSortDirection: SortDirection | null;
    /** For the sort buttons in the header. An object goes to every button, so give an `id` with a callback. */
    sortButtonAttributes?:
        TableSortButtonAttributes | ((state: TableSortButtonState<R, K>) => TableSortButtonAttributes);
    /** The label of the Select above stacked rows: "Sort by" by default. Its options have `sortLabels` on the column. */
    sortSelectLabel?: string;
    /** For the "Sort by" Select above stacked rows. */
    sortSelectAttributes?: TableSortSelectAttributes;
};
