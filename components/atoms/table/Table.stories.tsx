import type { Meta, StoryObj } from '@storybook/nextjs';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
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

export const WiderThanItsContainer: Story = {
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
                The columns are wider together than a phone. Test it with the viewport menu in the toolbar (the one that
                lists Phone, Phablet, Tablet, Laptop and Desktop): on a Phone the table scrolls sideways in its own box,
                and the page around it doesn&apos;t.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};
