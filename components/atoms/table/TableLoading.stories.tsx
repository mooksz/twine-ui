import type { Meta, StoryObj } from '@storybook/nextjs';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import type { Order } from './story-examples/orders';
import { ORDERS_META } from './story-examples/orders-meta';
import { Table } from './Table';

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
    args: {
        loading: true,
        loadingRender: 'Fetching your orders. This can take a few seconds.',
    },
    render: args => (
        <>
            <StoryExplanation>
                loadingRender replaces the animation and its hidden message. The row is as tall as this content, so pass
                something about as tall as the rows to keep the content below the table from jumping.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};
