import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Button } from '../../button/Button';
import { Text } from '../../text/Text';
import type { Order } from './story-examples/orders';
import { ORDERS_META } from './story-examples/orders-meta';
import { Table, type TableProps } from '../Table';

function CancelableOrders(props: Readonly<TableProps<Order>>) {
    const [isLoading, setIsLoading] = useState(true);

    return (
        <Table
            {...props}
            loading={isLoading}
            loadingRender={
                <>
                    <Text>Fetching your latest orders. This can take a few seconds.</Text>
                    <Button variant="link" onClick={() => setIsLoading(false)}>
                        Cancel
                    </Button>
                </>
            }
        />
    );
}

const meta = {
    ...ORDERS_META,
    title: 'Atoms/Table/Loading',
    component: Table<Order>,
} satisfies Meta<typeof Table<Order>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Loading: Story = {
    args: {
        loading: true,
    },
    render: args => (
        <>
            <StoryExplanation>
                While loading, one row with an animation takes the place of the rows. A screen reader gets a hidden
                message instead. With reduced motion, the animation is slower.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};

export const LoadingWithCustomContent: Story = {
    render: args => (
        <>
            <StoryExplanation>
                loadingRender replaces the animation and its hidden message. The row is as tall as this content, so pass
                something about as tall as the rows to keep the content below the table from jumping. Cancel stops
                loading and shows the orders the page already had. Use Tab to focus the button and press Space or Enter:
                the button disappears and the focus moves to the table, which gets a ring.
            </StoryExplanation>
            <CancelableOrders {...args} />
        </>
    ),
};
