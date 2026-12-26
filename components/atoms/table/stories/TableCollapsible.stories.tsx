import type { Meta, StoryObj } from '@storybook/nextjs';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { CollapsibleOrders } from './story-examples/collapsible-orders/CollapsibleOrders';
import type { Order } from './story-examples/orders';
import { ORDERS_META } from './story-examples/orders-meta';
import { Table } from '../Table';

const meta = {
    ...ORDERS_META,
    title: 'Atoms/Table/Collapsible',
    component: Table<Order>,
} satisfies Meta<typeof Table<Order>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Collapsible: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Click the arrow at the end of a row to open more content below it. One row is open at a time, so opening
                a row closes the other one. The table names each button for screen readers: &quot;More info about&quot;
                plus the row&apos;s name. Here rowName is &quot;Order&quot;, so the first one is &quot;More info about
                #1042&quot;. See the Row Name story under Table for how to choose the row&apos;s name. The column is
                read as &quot;More info&quot;. With a label: &quot;Delivery details of&quot; and a header:
                &quot;Delivery details&quot;, it will read &quot;Delivery details of #1042&quot; and &quot;Delivery
                details&quot;.
            </StoryExplanation>
            <CollapsibleOrders />
        </>
    ),
};

export const CollapsibleWithMultiple: Story = {
    render: () => (
        <>
            <StoryExplanation>
                With multiple, opening a row leaves the others as they are, so several can be open at once.
            </StoryExplanation>
            <CollapsibleOrders multiple />
        </>
    ),
};

export const CollapsibleWithHiddenUntilFound: Story = {
    render: () => (
        <>
            <StoryExplanation>
                With hiddenUntilFound, the browser&apos;s page search also finds text in closed rows. Press Ctrl+F or
                Cmd+F, search for &quot;e-mail&quot; and press Enter to go to the next match: the row with the match
                opens and the previous one closes. With multiple, the previous one stays open. It can&apos;t be combined
                with unwrap. A browser that doesn&apos;t support it, like Safari before 26.2, doesn&apos;t search closed
                rows.
            </StoryExplanation>
            <CollapsibleOrders hiddenUntilFound />
        </>
    ),
};

export const CollapsibleWithUnwrap: Story = {
    args: {
        rowName: 'Order',
        collapsibleRow: {
            unwrap: true,
            renderer: ({ row, columnCount }) => (
                <>
                    <td colSpan={2}>Delivery</td>
                    <td colSpan={columnCount - 2}>Sent to {row.customer} by standard post.</td>
                </>
            ),
        },
    },
    render: args => (
        <>
            <StoryExplanation>
                With unwrap, the table adds no cell around the content, so the renderer returns its own cells. Here the
                first one spans two columns, and the second spans the rest, worked out from columnCount. These cells
                have no styles of their own, because those are up to the page.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};
