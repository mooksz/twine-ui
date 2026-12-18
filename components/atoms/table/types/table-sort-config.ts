import type { SortDirection } from '@/types/sort-direction';

export type TableSortConfig<K extends string = string> = {
    /** `null` when the table isn't sorted by a column yet. */
    activeSortKey: K | null;
    activeSortDirection: SortDirection | null;
    onSort: (change: { sortKey: K; direction: SortDirection }) => void;
};
