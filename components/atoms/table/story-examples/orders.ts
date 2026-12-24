import type { Meta } from '@storybook/nextjs';
import { Table } from '../Table';

export type Order = { id: number; number: string; customer: string; date: string; status: string; total: string };

export const ORDERS: Order[] = [
    { id: 1, number: '#1042', customer: 'Jane Doe', date: '3 March', status: 'Shipped', total: '€84.50' },
    { id: 2, number: '#1043', customer: 'John Smith', date: '4 March', status: 'Processing', total: '€129.00' },
    { id: 3, number: '#1044', customer: 'Alex Johnson', date: '6 March', status: 'Delivered', total: '€42.95' },
];

export const NO_ORDERS: Order[] = [];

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
