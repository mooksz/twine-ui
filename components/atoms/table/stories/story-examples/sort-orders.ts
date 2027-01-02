import type { SortDirection } from '@/types/sort-direction';
import { ORDERS, type Order } from './orders';
import type { TableColumn } from '../../types/table-column';

type SortOrdersOptions = { sortKey: string | null; direction: SortDirection | null };

export const SORTABLE_COLUMNS: TableColumn<Order>[] = [
    { header: 'Order', sortableKey: 'number', renderer: ({ row }) => row.number },
    { header: 'Customer', sortableKey: 'customer', renderer: ({ row }) => row.customer },
    { header: 'Date', sortableKey: 'date', renderer: ({ row }) => row.date },
    { header: 'Status', renderer: ({ row }) => row.status },
    { header: 'Total', sortableKey: 'total', renderer: ({ row }) => row.total },
];

/** The same for every order when there's no such column, so the orders then keep their order. */
function getSortValue(order: Record<string, string | number>, sortKey: string) {
    return String(order[sortKey]);
}

export function sortOrders(options: SortOrdersOptions) {
    const { sortKey, direction } = options;

    return ORDERS.toSorted((orderA, orderB) => {
        if (!sortKey) return 0;

        const order = getSortValue(orderA, sortKey).localeCompare(getSortValue(orderB, sortKey), 'en', {
            numeric: true,
        });

        return direction === 'descending' ? -order : order;
    });
}
