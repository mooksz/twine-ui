import type { Meta, StoryObj } from '@storybook/nextjs';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Button } from '../button/Button';
import { Table } from './Table';

type Order = { id: number; number: string; customer: string; date: string; status: string; total: string };

const ORDERS: Order[] = [
    { id: 1, number: '#1042', customer: 'Jane Doe', date: '3 March', status: 'Shipped', total: '€84.50' },
    { id: 2, number: '#1043', customer: 'John Smith', date: '4 March', status: 'Processing', total: '€129.00' },
    { id: 3, number: '#1044', customer: 'Alex Johnson', date: '6 March', status: 'Delivered', total: '€42.95' },
];

const NO_ORDERS: Order[] = [];

const meta = {
    title: 'Atoms/Table',
    component: Table<Order>,
    args: {
        caption: 'Orders',
        rowKey: 'id',
        rows: ORDERS,
        columns: [
            { label: 'Order', cellRenderer: ({ row }) => row.number },
            { label: 'Customer', cellRenderer: ({ row }) => row.customer },
            { label: 'Date', cellRenderer: ({ row }) => row.date },
            { label: 'Status', cellRenderer: ({ row }) => row.status },
            { label: 'Total', cellRenderer: ({ row }) => row.total },
        ],
    },
    argTypes: {
        columns: { control: false },
        rows: { control: false },
    },
} satisfies Meta<typeof Table<Order>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Empty: Story = {
    args: {
        rows: NO_ORDERS,
    },
};

export const VisibleCaption: Story = {
    args: {
        showCaption: true,
    },
};

export const RowName: Story = {
    args: {
        rowName: 'Order',
    },
    render: args => (
        <>
            <StoryExplanation>
                The Order column names every row: a screen reader announces the order number with each cell in the row.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};

export const ColumnOmittedFromRowName: Story = {
    args: {
        columns: [
            { label: 'Order', cellRenderer: ({ row }) => row.number },
            { label: 'Customer', cellRenderer: ({ row }) => row.customer },
            { label: 'Total', cellRenderer: ({ row }) => row.total },
            {
                label: 'Actions',
                omitFromRowName: true,
                cellRenderer: () => <Button variant="secondary">Edit</Button>,
            },
        ],
    },
    render: args => (
        <>
            <StoryExplanation>
                Without rowName, all cells together name the row. The Actions column sets omitFromRowName, because its
                button text says nothing about the row: the first row is named &quot;#1042 Jane Doe €84.50&quot;,
                without &quot;Edit&quot;.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};

export const WiderThanItsContainer: Story = {
    globals: {
        viewport: { value: 'phablet', isRotated: false },
    },
    args: {
        columns: [
            { label: 'Order', minWidth: '8rem', cellRenderer: ({ row }) => row.number },
            { label: 'Customer', minWidth: '12rem', cellRenderer: ({ row }) => row.customer },
            { label: 'Date', minWidth: '10rem', cellRenderer: ({ row }) => row.date },
            { label: 'Status', minWidth: '10rem', cellRenderer: ({ row }) => row.status },
            { label: 'Total', minWidth: '8rem', cellRenderer: ({ row }) => row.total },
        ],
    },
    render: args => (
        <>
            <StoryExplanation>
                The columns are wider together than the Phablet viewport this story opens in: the table scrolls sideways
                in its own box, and the page around it doesn&apos;t.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};
