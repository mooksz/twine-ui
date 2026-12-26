import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Button } from '../../button/Button';
import { Text } from '../../text/Text';
import { NO_ORDERS, ORDERS, type Order } from './story-examples/orders';
import { ORDERS_META } from './story-examples/orders-meta';
import { Table, type TableProps } from '../Table';

function FilteredOrders(props: Readonly<TableProps<Order>>) {
    const [hasFilters, setHasFilters] = useState(true);

    return (
        <Table
            {...props}
            rows={hasFilters ? NO_ORDERS : ORDERS}
            noDataRender={
                <>
                    <Text>No orders match your filters.</Text>
                    <Button variant="link" onClick={() => setHasFilters(false)}>
                        Clear filters
                    </Button>
                </>
            }
        />
    );
}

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
    render: args => (
        <>
            <StoryExplanation>
                noDataRender replaces the default message. Clear filters shows the orders. Use Tab to focus the button
                and press Space or Enter: the button disappears and the focus moves to the table, which gets a ring.
            </StoryExplanation>
            <FilteredOrders {...args} />
        </>
    ),
};
