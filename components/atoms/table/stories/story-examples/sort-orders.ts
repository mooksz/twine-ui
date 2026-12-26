import type { SortDirection } from '@/types/sort-direction';
import { ORDERS, type Order } from './orders';
import type { TableColumn } from '../../types/table-column';

export type OrderSortKey = 'number' | 'customer' | 'date' | 'total';

type SortOrdersOptions = { sortKey: OrderSortKey | null; direction: SortDirection | null };

export const SORTABLE_COLUMNS: TableColumn<Order, OrderSortKey>[] = [
    { header: 'Order', sortableKey: 'number', renderer: ({ row }) => row.number },
    { header: 'Customer', sortableKey: 'customer', renderer: ({ row }) => row.customer },
    { header: 'Date', sortableKey: 'date', renderer: ({ row }) => row.date },
    { header: 'Status', renderer: ({ row }) => row.status },
    { header: 'Total', sortableKey: 'total', renderer: ({ row }) => row.total },
];

export function sortOrders(options: SortOrdersOptions) {
    const { sortKey, direction } = options;

    return ORDERS.toSorted((orderA, orderB) => {
        if (!sortKey) return 0;

        const order = orderA[sortKey].localeCompare(orderB[sortKey], 'en', { numeric: true });

        return direction === 'descending' ? -order : order;
    });
}
