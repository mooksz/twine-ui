import type { Meta, StoryObj } from '@storybook/nextjs';
import { Button } from '../button/Button';
import { NO_ORDERS, ORDERS_META, type Order } from './story-examples/orders';
import { Table } from './Table';

const meta = {
    ...ORDERS_META,
    title: 'Atoms/Table/Empty',
    component: Table<Order>,
} satisfies Meta<typeof Table<Order>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {
    args: {
        rows: NO_ORDERS,
    },
};

export const EmptyWithCustomContent: Story = {
    args: {
        rows: NO_ORDERS,
        noDataRender: <Button variant="secondary">Place your first order</Button>,
    },
};
