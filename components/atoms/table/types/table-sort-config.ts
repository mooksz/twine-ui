export type TableSortConfig<K extends string = string> = {
    activeSortKey: K;
    activeDirection: 'ascending' | 'descending';
    onSort: (sortKey: K, direction: 'ascending' | 'descending') => void;
};
