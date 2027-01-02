'use client';

import { useState } from 'react';
import type { SortDirection } from '@/types/sort-direction';
import type { Order } from '../orders';
import { SORTABLE_COLUMNS, sortOrders } from '../sort-orders';
import { Table, type TableProps } from '../../../Table';
import type { TableColumn } from '../../../types/table-column';
import type { TableSortChange } from '../../../types/table-sort-config';

type SortableOrdersProps = {
    initialSortKey: string | null;
    sortSelectLabel?: string;
    columns?: TableColumn<Order>[];
    isSelectable?: boolean;
    isSlow?: boolean;
    initialIsLoading?: boolean;
    stacked?: TableProps<Order>['stacked'];
};

export function SortableOrders(props: Readonly<SortableOrdersProps>) {
    const {
        initialSortKey,
        sortSelectLabel,
        columns = SORTABLE_COLUMNS,
        isSelectable,
        isSlow,
        initialIsLoading = false,
        stacked,
    } = props;
    const [sortKey, setSortKey] = useState(initialSortKey);
    const [direction, setDirection] = useState<SortDirection | null>(initialSortKey ? 'ascending' : null);
    const [selectedItems, setSelectedItems] = useState([1]);
    const [isLoading, setIsLoading] = useState(initialIsLoading);

    const sortedOrders = sortOrders({ sortKey, direction });

    function onSortOrders(change: TableSortChange) {
        setSortKey(change.sortKey);
        setDirection(change.direction);

        if (!isSlow) return;

        setIsLoading(true);
        setTimeout(() => setIsLoading(false), 2000);
    }

    return (
        <Table
            caption="Orders"
            stacked={stacked}
            loading={isLoading}
            rowKey="id"
            rowName="Order"
            rows={sortedOrders}
            sortable={{
                activeSortKey: sortKey,
                activeSortDirection: direction,
                onSort: onSortOrders,
                sortSelectLabel,
            }}
            selectable={
                isSelectable
                    ? {
                          referenceField: 'id',
                          selectedItems,
                          onSelect: change => setSelectedItems(change.selectedItems),
                          onSelectAll: change => setSelectedItems(change.selectedItems),
                      }
                    : undefined
            }
            columns={columns}
        />
    );
}
