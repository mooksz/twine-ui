'use client';

import { useState } from 'react';
import type { SortDirection } from '@/types/sort-direction';
import { Text } from '../../../../text/Text';
import type { Order } from '../orders';
import { sortOrders } from '../sort-orders';
import { Table, type TableProps } from '../../../Table';

type CollapsibleOrdersSortKey = 'number' | 'customer';

type CollapsibleOrdersProps = {
    rowAction?: TableProps<Order>['rowAction'];
    multiple?: boolean;
    hiddenUntilFound?: boolean;
    isSelectable?: boolean;
    stacked?: TableProps<Order>['stacked'];
};

export function CollapsibleOrders(props: Readonly<CollapsibleOrdersProps>) {
    const { rowAction, multiple, hiddenUntilFound, isSelectable, stacked } = props;
    const [sortKey, setSortKey] = useState<CollapsibleOrdersSortKey>('number');
    const [direction, setDirection] = useState<SortDirection>('ascending');
    const [selectedItems, setSelectedItems] = useState<number[]>([]);

    const sortedOrders = sortOrders({ sortKey, direction });

    return (
        <Table
            caption="Orders"
            stacked={stacked}
            rowKey="id"
            rowName="Order"
            rows={sortedOrders}
            sortable={{
                activeSortKey: sortKey,
                activeSortDirection: direction,
                onSort: change => {
                    setSortKey(change.sortKey);
                    setDirection(change.direction);
                },
            }}
            selectable={
                isSelectable
                    ? {
                          referenceField: 'id',
                          selectedItems,
                          onSelect: change => setSelectedItems(change.selectedItems),
                      }
                    : undefined
            }
            rowAction={rowAction}
            collapsibleRow={{
                multiple,
                hiddenUntilFound,
                renderer: ({ row }) => (
                    <Text noMarginBottom>
                        {row.customer} placed this order on {row.date}. We send an e-mail when its status changes.
                    </Text>
                ),
            }}
            columns={[
                { header: 'Order', sortableKey: 'number', renderer: ({ row }) => row.number },
                { header: 'Customer', sortableKey: 'customer', renderer: ({ row }) => row.customer },
                { header: 'Status', renderer: ({ row }) => row.status },
                { header: 'Total', renderer: ({ row }) => row.total },
            ]}
        />
    );
}
