export type TableStackedConfig = {
    /**
     * Below this breakpoint, a row's cells are stacked, each with its column's header before the value.
     * The header is hidden then, so a "Sort by" Select and a "Select all" checkbox show above the rows.
     */
    stackBelow: 'phablet' | 'tablet' | 'laptop' | 'desktop';
    /** Leaves out the "Sort by" Select. The rows can't be sorted while stacked then. */
    hideSortSelect?: boolean;
    /** Leaves out the "Select all" checkbox above the rows. The header and the bottom keep theirs. */
    hideSelectAll?: boolean;
    /** Leaves out all controls above the stacked rows. The "Select all" checkboxes in the header and at the bottom stay. */
    hideControls?: boolean;
    /** Puts a row's checkbox on its own line above the data. By default, it's beside the data. */
    checkboxOnOwnLine?: boolean;
    /** Puts a row's collapsible row button on its own line below the data. By default, it's beside the data. */
    collapsibleButtonOnOwnLine?: boolean;
    /** Puts a row's link or button (`rowAction`) on its own line below the data. By default, it's beside the data. */
    rowActionOnOwnLine?: boolean;
};
