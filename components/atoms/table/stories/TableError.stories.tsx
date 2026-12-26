import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Button } from '../../button/Button';
import { Text } from '../../text/Text';
import { ORDERS, type Order } from './story-examples/orders';
import { ORDERS_META } from './story-examples/orders-meta';
import { Table } from '../Table';

function FailedOrders() {
    const [hasFailed, setHasFailed] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    function onClickRetryButton() {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setHasFailed(false);
        }, 2000);
    }

    return (
        <Table
            caption="Orders"
            loading={isLoading}
            error={hasFailed}
            errorRender={
                <>
                    <Text role="alert">Your orders could not be loaded.</Text>
                    <Button variant="link" onClick={onClickRetryButton}>
                        Try again
                    </Button>
                </>
            }
            rowKey="id"
            rowName="Order"
            rows={ORDERS}
            columns={[
                { header: 'Order', renderer: ({ row }) => row.number },
                { header: 'Customer', renderer: ({ row }) => row.customer },
                { header: 'Total', renderer: ({ row }) => row.total },
            ]}
        />
    );
}

const meta = {
    ...ORDERS_META,
    title: 'Atoms/Table/Error',
    component: Table<Order>,
} satisfies Meta<typeof Table<Order>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithError: Story = {
    args: {
        error: true,
    },
    render: args => (
        <>
            <StoryExplanation>
                With error, one row with a message takes the place of the rows, e.g. when the request for them failed. A
                screen reader reads the message out when it appears. Sorting still works, so a visitor can try again
                that way.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};

export const ErrorWithCustomContent: Story = {
    render: () => (
        <>
            <StoryExplanation>
                errorRender replaces the default message. Click Try again: the story turns loading on, which wins over
                the error, and shows the orders after two seconds. Use Tab to focus the button and press Space or Enter:
                the button disappears and the focus moves to the table, which gets a ring.
            </StoryExplanation>
            <FailedOrders />
        </>
    ),
};
