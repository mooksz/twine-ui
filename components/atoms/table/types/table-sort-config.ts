export type TableSortConfig<K extends string = string> = {
    /** `null` when the table isn't sorted by a column yet. */
    activeSortKey: K | null;
    activeSortDirection: 'ascending' | 'descending' | null;
    onSort: (sortKey: K, direction: 'ascending' | 'descending') => void;
};
