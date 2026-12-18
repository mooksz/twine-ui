export type TableSortConfig<K extends string | null = string | null> = {
    activeSortKey: K;
    activeDirection: 'ascending' | 'descending';
    onSort: (sortKey: K, direction: 'ascending' | 'descending') => void;
};
