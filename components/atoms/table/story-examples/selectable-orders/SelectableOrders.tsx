'use client';

import { useState } from 'react';
import { ORDERS, type Order } from '../orders';
import { Table, type TableProps } from '../../Table';
import type { TableSelectableConfig } from '../../types/table-selectable-config';

type SelectableOrdersProps = {
    initialSelectedItems: number[];
    disabledItems?: number[];
    disabled?: boolean;
    hasSelectAll?: boolean;
    selectAllPosition?: TableSelectableConfig<Order>['selectAllPosition'];
    selectAllLabel?: TableSelectableConfig<Order>['selectAllLabel'];
    announceSelectedCount?: boolean;
    selectedCountLabel?: TableSelectableConfig<Order>['selectedCountLabel'];
    rowCheckboxLabel?: string;
    stacked?: TableProps<Order>['stacked'];
};

export function SelectableOrders(props: Readonly<SelectableOrdersProps>) {
    const {
        initialSelectedItems,
        disabledItems,
        disabled,
        hasSelectAll = true,
        selectAllPosition,
        selectAllLabel,
        announceSelectedCount,
        selectedCountLabel,
        rowCheckboxLabel,
        stacked,
    } = props;
    const [selectedItems, setSelectedItems] = useState(initialSelectedItems);

    return (
        <Table
            caption="Orders"
            stacked={stacked}
            rowKey="id"
            rowName="Order"
            rows={ORDERS}
            selectable={{
                referenceField: 'id',
                selectedItems,
                onSelect: change => setSelectedItems(change.selectedItems),
                onSelectAll: hasSelectAll ? change => setSelectedItems(change.selectedItems) : undefined,
                disabledItems,
                disabled,
                selectAllPosition,
                selectAllLabel,
                announceSelectedCount,
                selectedCountLabel,
                rowCheckboxLabel,
            }}
            columns={[
                { header: 'Order', renderer: ({ row }) => row.number },
                { header: 'Customer', renderer: ({ row }) => row.customer },
                { header: 'Date', renderer: ({ row }) => row.date },
                { header: 'Status', renderer: ({ row }) => row.status },
                { header: 'Total', renderer: ({ row }) => row.total },
            ]}
        />
    );
}
