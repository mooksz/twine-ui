import type { Meta, StoryObj } from '@storybook/nextjs';
import type { Route } from 'next';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { CollapsibleOrders } from './story-examples/collapsible-orders/CollapsibleOrders';
import type { Order } from './story-examples/orders';
import { ORDERS_META } from './story-examples/orders-meta';
import { OrdersWithDialog } from './story-examples/orders-with-dialog/OrdersWithDialog';
import { Table } from '../Table';

const meta = {
    ...ORDERS_META,
    title: 'Atoms/Table/Clickable rows',
    component: Table<Order>,
} satisfies Meta<typeof Table<Order>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ClickableRows: Story = {
    args: {
        rowName: 'Order',
        rowAction: { linkAttributes: ({ row }) => ({ href: `/orders/${row.id}` as Route }) },
    },
    render: args => (
        <>
            <StoryExplanation>
                Click anywhere on a row to follow the link at its end. The keyboard and a screen reader find one link
                per row. The table names it for screen readers: &quot;View&quot; plus the row&apos;s name. Here rowName
                is &quot;Order&quot;, so the first one is &quot;View #1042&quot;. See the Row Name story under Table for
                how to choose the row&apos;s name. The column is read as &quot;View&quot;. Both texts can be replaced,
                with label and header. The links lead to pages that don&apos;t exist in Storybook.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};

export const ClickableRowsWithButton: Story = {
    render: () => (
        <>
            <StoryExplanation>
                With type: &quot;button&quot;, a row does something on the page instead of leading to another one. Click
                anywhere on a row to open a dialog about it. The table names each button for screen readers:
                &quot;View&quot; plus the row&apos;s name. Here rowName is &quot;Order&quot;, so the first one is
                &quot;View #1042&quot;. See the Row Name story under Table for how to choose the row&apos;s name.
            </StoryExplanation>
            <OrdersWithDialog />
        </>
    ),
};

export const ClickableRowsWithDisabledAndLoadingRows: Story = {
    args: {
        rowName: 'Order',
        rowAction: {
            type: 'button',
            buttonAttributes: ({ row }) => (row.id === 3 ? { loading: true } : { disabled: row.id === 2 }),
        },
    },
    render: args => (
        <>
            <StoryExplanation>
                Only the first row is clickable, so only that one lights up when you hover it. The button of #1043 is
                disabled and the one of #1044 is loading, so a click elsewhere on those rows does nothing either. A link
                can be disabled the same way.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};

export const ClickableRowsWithCheckboxAndCollapsible: Story = {
    render: () => (
        <>
            <StoryExplanation>
                The checkbox and the button that opens the row sit above the link: clicking them doesn&apos;t follow it.
                A click anywhere else on the row does, except in the content that opens below it.
            </StoryExplanation>
            <CollapsibleOrders
                isSelectable
                rowAction={{ linkAttributes: ({ row }) => ({ href: `/orders/${row.id}` as Route }) }}
            />
        </>
    ),
};
