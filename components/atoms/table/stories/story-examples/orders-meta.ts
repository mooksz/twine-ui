import type { Meta } from '@storybook/nextjs';
import type { Table } from '../../Table';
import { type Order, ORDERS } from './orders';

/** The args and settings the Table's stories files share. */
export const ORDERS_META = {
    args: {
        caption: 'Orders',
        rowKey: 'id',
        rows: ORDERS,
        columns: [
            { header: 'Order', renderer: ({ row }) => row.number },
            { header: 'Customer', renderer: ({ row }) => row.customer },
            { header: 'Date', renderer: ({ row }) => row.date },
            { header: 'Status', renderer: ({ row }) => row.status },
            { header: 'Total', renderer: ({ row }) => row.total },
        ],
    },
    parameters: {
        nextjs: { appDirectory: true },
    },
    argTypes: {
        columns: { control: false },
        rows: { control: false },
        noDataRender: { control: false },
        loadingRender: { control: false },
        errorRender: { control: false },
        collapsibleRow: { control: false },
        rowAction: { control: false },
        footer: { control: false },
    },
} satisfies Meta<typeof Table<Order>>;
