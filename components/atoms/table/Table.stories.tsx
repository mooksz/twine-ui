import type { Meta, StoryObj } from '@storybook/nextjs';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Button } from '../button/Button';
import type { Order } from './stories/story-examples/orders';
import { ORDERS_META } from './stories/story-examples/orders-meta';
import { Table } from './Table';

const meta = {
    ...ORDERS_META,
    title: 'Atoms/Table',
    component: Table<Order>,
} satisfies Meta<typeof Table<Order>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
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
                rowName is set to &quot;Order&quot;, so the Order column names every row: the first one is
                &quot;#1042&quot;. Without rowName, all cells together do, see the Column Omitted From Row Name story.
                The table also puts this name in its checkboxes, buttons and links, like &quot;Select #1042&quot;.
                Screen reader users move through a table cell by cell, with their screen reader&apos;s own keys. Going
                down the Total column, they can then hear which order each amount belongs to: &quot;#1043, €129.00&quot;
                instead of only &quot;€129.00&quot;.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};

export const RowNameOfSeveralColumns: Story = {
    args: {
        rowName: ['Order', 'Customer'],
    },
    render: args => (
        <>
            <StoryExplanation>
                rowName is set to &quot;Order&quot; and &quot;Customer&quot;, so these columns name every row together:
                the first one is &quot;#1042 Jane Doe&quot;. The name follows the order of the columns in the table, not
                the order in rowName.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};

export const ColumnOmittedFromRowName: Story = {
    args: {
        columns: [
            { header: 'Order', renderer: ({ row }) => row.number },
            { header: 'Customer', renderer: ({ row }) => row.customer },
            { header: 'Total', renderer: ({ row }) => row.total },
            {
                header: 'Actions',
                omitFromRowName: true,
                renderer: <Button variant="secondary">Edit</Button>,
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
    parameters: { startViewport: 'phablet' },
    args: {
        columns: [
            { header: 'Order', minWidth: '8rem', renderer: ({ row }) => row.number },
            { header: 'Customer', minWidth: '12rem', renderer: ({ row }) => row.customer },
            { header: 'Date', minWidth: '10rem', renderer: ({ row }) => row.date },
            { header: 'Status', minWidth: '10rem', renderer: ({ row }) => row.status },
            { header: 'Total', minWidth: '8rem', renderer: ({ row }) => row.total },
        ],
    },
    render: args => (
        <>
            <StoryExplanation>
                The columns are 768px wide together, and this story opens at the Phablet viewport (576px): the table
                scrolls sideways in its own box, and the page around it doesn&apos;t. The docs page has no set viewport,
                so open the story itself to see it. Pick Laptop (992px) or Desktop (1200px) in the toolbar&apos;s
                viewport menu to see the table fit.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};
