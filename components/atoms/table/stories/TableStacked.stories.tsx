import type { Meta, StoryObj } from '@storybook/nextjs';
import type { Route } from 'next';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Button } from '../../button/Button';
import { CollapsibleOrders } from './story-examples/collapsible-orders/CollapsibleOrders';
import { NO_ORDERS, type Order } from './story-examples/orders';
import { ORDERS_META } from './story-examples/orders-meta';
import { OrdersWithDialog } from './story-examples/orders-with-dialog/OrdersWithDialog';
import { SelectableOrders } from './story-examples/selectable-orders/SelectableOrders';
import { SortableOrders } from './story-examples/sortable-orders/SortableOrders';
import { TOTAL_FOOTER } from './story-examples/total-footer';
import { Table } from '../Table';

const meta = {
    ...ORDERS_META,
    title: 'Atoms/Table/Stacked',
    component: Table<Order>,
} satisfies Meta<typeof Table<Order>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Stacked: Story = {
    parameters: { startViewport: 'phablet' },
    args: {
        stacked: { stackBelow: 'tablet' },
        rowName: 'Order',
        columns: [
            { header: 'Order', renderer: ({ row }) => row.number },
            { header: 'Customer', renderer: ({ row }) => row.customer },
            { header: 'Date', renderer: ({ row }) => row.date },
            { header: 'Status', renderer: ({ row }) => row.status },
            { header: 'Total', renderer: ({ row }) => row.total },
            {
                header: 'Actions',
                headerSrOnly: true,
                omitFromRowName: true,
                renderer: <Button variant="secondary">Edit</Button>,
            },
        ],
    },
    render: args => (
        <>
            <StoryExplanation>
                With stackBelow set to tablet, a row&apos;s cells are below each other on a screen under 768px, each
                with its column&apos;s header before the value and a thicker line where the next row starts. This story
                opens at the Phablet viewport (576px). The docs page doesn&apos;t, so open the story itself to see the
                stacked rows, and pick Tablet (768px) or wider in the toolbar&apos;s viewport menu to see the normal
                table. The Edit button has no header before it, because its column sets headerSrOnly. A screen reader
                still reads a table in both layouts.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};

export const StackedSortable: Story = {
    parameters: { startViewport: 'phablet' },
    render: () => (
        <>
            <StoryExplanation>
                With only sortable, just the &quot;Sort by&quot; Select is above the rows. It has an option per
                direction for each column with a sortableKey, so Status isn&apos;t in it. This story opens at the
                Phablet viewport (576px). The docs page doesn&apos;t, so open the story itself to see the stacked rows,
                and pick Tablet (768px) or wider in the toolbar&apos;s viewport menu to see the normal table.
            </StoryExplanation>
            <SortableOrders initialSortKey="number" stacked={{ stackBelow: 'tablet' }} />
        </>
    ),
};

export const StackedSelectable: Story = {
    parameters: { startViewport: 'phablet' },
    render: () => (
        <>
            <StoryExplanation>
                Each row&apos;s checkbox is beside its data, at the top. To align it differently, give its cell a
                className that sets align-self, with selectable.cellAttributes. The header row is hidden, so
                &quot;Select all&quot; is above the rows. This story opens at the Phablet viewport (576px). The docs
                page doesn&apos;t, so open the story itself to see the stacked rows, and pick Tablet (768px) or wider in
                the toolbar&apos;s viewport menu to see the normal table. Order #1043 is in disabledItems, so it
                can&apos;t be selected.
            </StoryExplanation>
            <SelectableOrders initialSelectedItems={[1]} disabledItems={[2]} stacked={{ stackBelow: 'tablet' }} />
        </>
    ),
};

export const StackedWithSortLabels: Story = {
    parameters: { startViewport: 'phablet' },
    render: () => (
        <>
            <StoryExplanation>
                sortSelectLabel replaces &quot;Sort by&quot;, and the sortLabels of the Date column replace
                &quot;ascending&quot; and &quot;descending&quot; in its options: &quot;Date (oldest first)&quot;. The
                other columns keep the default texts. This story opens at the Phablet viewport (576px). The docs page
                doesn&apos;t, so open the story itself to see the stacked rows, and pick Tablet (768px) or wider in the
                toolbar&apos;s viewport menu to see the normal table, where a screen reader reads the sortLabels with
                the Date column&apos;s sort button: &quot;Sort newest first&quot;.
            </StoryExplanation>
            <SortableOrders
                initialSortKey="date"
                sortSelectLabel="Order by"
                columns={[
                    { header: 'Order', sortableKey: 'number', renderer: ({ row }) => row.number },
                    {
                        header: 'Date',
                        sortableKey: 'date',
                        sortLabels: { ascending: 'oldest first', descending: 'newest first' },
                        renderer: ({ row }) => row.date,
                    },
                    { header: 'Total', sortableKey: 'total', renderer: ({ row }) => row.total },
                ]}
                stacked={{ stackBelow: 'tablet' }}
            />
        </>
    ),
};

export const StackedWithSelectAllLabel: Story = {
    parameters: { startViewport: 'phablet' },
    render: () => (
        <>
            <StoryExplanation>
                selectAllLabel is a callback here: the table gives it the number of selected orders, so the text changes
                when you tick one. rowCheckboxLabel replaces the hidden &quot;Select&quot; before a row&apos;s name: a
                screen reader reads &quot;Add to export #1042&quot;. This story opens at the Phablet viewport (576px).
                The docs page doesn&apos;t, so open the story itself to see the stacked rows, and pick Tablet (768px) or
                wider in the toolbar&apos;s viewport menu to see the normal table, where the label is only there for
                screen readers.
            </StoryExplanation>
            <SelectableOrders
                initialSelectedItems={[1]}
                disabledItems={[2]}
                selectAllLabel={({ selectedCount }) => `Export all orders (${selectedCount} selected)`}
                rowCheckboxLabel="Add to export"
                stacked={{ stackBelow: 'tablet' }}
            />
        </>
    ),
};

export const StackedWithSelectAllAtBottom: Story = {
    parameters: { startViewport: 'phablet' },
    render: () => (
        <>
            <StoryExplanation>
                With selectAllPosition set to &quot;bottom&quot;, the &quot;Select all&quot; checkbox is below the
                stacked rows, not above them. This story opens at the Phablet viewport (576px). The docs page
                doesn&apos;t, so open the story itself to see the stacked rows, and pick Tablet (768px) or wider in the
                toolbar&apos;s viewport menu to see the normal table.
            </StoryExplanation>
            <SelectableOrders
                initialSelectedItems={[1]}
                selectAllPosition="bottom"
                stacked={{ stackBelow: 'tablet' }}
            />
        </>
    ),
};

export const StackedWithSelectAllAtTopAndBottom: Story = {
    parameters: { startViewport: 'phablet' },
    render: () => (
        <>
            <StoryExplanation>
                With selectAllPosition set to &quot;both&quot;, there&apos;s a &quot;Select all&quot; checkbox above and
                below the stacked rows. Tick one of them: the other one follows. This story opens at the Phablet
                viewport (576px). The docs page doesn&apos;t, so open the story itself to see the stacked rows, and pick
                Tablet (768px) or wider in the toolbar&apos;s viewport menu to see the normal table.
            </StoryExplanation>
            <SelectableOrders initialSelectedItems={[1]} selectAllPosition="both" stacked={{ stackBelow: 'tablet' }} />
        </>
    ),
};

export const StackedSortableAndSelectable: Story = {
    parameters: { startViewport: 'phablet' },
    render: () => (
        <>
            <StoryExplanation>
                The header is hidden, so a &quot;Sort by&quot; Select and a &quot;Select all&quot; checkbox are above
                the rows. This story opens at the Phablet viewport (576px). The docs page doesn&apos;t, so open the
                story itself to see the stacked rows, and pick Tablet (768px) or wider in the toolbar&apos;s viewport
                menu to see the normal table. Status has no sortableKey, so it isn&apos;t in the Select.
            </StoryExplanation>
            <SortableOrders initialSortKey="number" isSelectable stacked={{ stackBelow: 'tablet' }} />
        </>
    ),
};

export const StackedCollapsible: Story = {
    parameters: { startViewport: 'phablet' },
    render: () => (
        <>
            <StoryExplanation>
                The checkbox is beside the data at the top, and the button that opens the row in the middle. To align
                the button differently, give its cell a className that sets align-self, with
                collapsibleRow.buttonCellAttributes. The content opens below the whole row, before the thicker line
                where the next row starts. This story opens at the Phablet viewport (576px). The docs page doesn&apos;t,
                so open the story itself to see the stacked rows, and pick Tablet (768px) or wider in the toolbar&apos;s
                viewport menu to see the normal table.
            </StoryExplanation>
            <CollapsibleOrders isSelectable stacked={{ stackBelow: 'tablet' }} />
        </>
    ),
};

export const StackedWithCheckboxOnOwnLine: Story = {
    parameters: { startViewport: 'phablet' },
    render: () => (
        <>
            <StoryExplanation>
                checkboxOnOwnLine puts each row&apos;s checkbox on its own line above the data. The button that opens
                the row stays beside the data. This story opens at the Phablet viewport (576px). The docs page
                doesn&apos;t, so open the story itself to see the stacked rows, and pick Tablet (768px) or wider in the
                toolbar&apos;s viewport menu to see the normal table.
            </StoryExplanation>
            <CollapsibleOrders isSelectable stacked={{ stackBelow: 'tablet', checkboxOnOwnLine: true }} />
        </>
    ),
};

export const StackedWithCollapsibleButtonOnOwnLine: Story = {
    parameters: { startViewport: 'phablet' },
    render: () => (
        <>
            <StoryExplanation>
                collapsibleButtonOnOwnLine puts the button that opens a row on its own line below the data. The checkbox
                stays beside the data. This story opens at the Phablet viewport (576px). The docs page doesn&apos;t, so
                open the story itself to see the stacked rows, and pick Tablet (768px) or wider in the toolbar&apos;s
                viewport menu to see the normal table.
            </StoryExplanation>
            <CollapsibleOrders isSelectable stacked={{ stackBelow: 'tablet', collapsibleButtonOnOwnLine: true }} />
        </>
    ),
};

export const StackedWithCheckboxAndCollapsibleButtonOnOwnLine: Story = {
    parameters: { startViewport: 'phablet' },
    render: () => (
        <>
            <StoryExplanation>
                With checkboxOnOwnLine and collapsibleButtonOnOwnLine, the checkbox is above the data and the button
                that opens the row below it. This story opens at the Phablet viewport (576px). The docs page
                doesn&apos;t, so open the story itself to see the stacked rows, and pick Tablet (768px) or wider in the
                toolbar&apos;s viewport menu to see the normal table.
            </StoryExplanation>
            <CollapsibleOrders
                isSelectable
                stacked={{ stackBelow: 'tablet', checkboxOnOwnLine: true, collapsibleButtonOnOwnLine: true }}
            />
        </>
    ),
};

export const StackedClickableRows: Story = {
    parameters: { startViewport: 'phablet' },
    render: () => (
        <>
            <StoryExplanation>
                Click anywhere on a stacked row to follow the link beside its data. The checkbox and the button that
                opens the row still work on their own. The content that opens below a row isn&apos;t part of the link.
                This story opens at the Phablet viewport (576px). The docs page doesn&apos;t, so open the story itself
                to see the stacked rows, and pick Tablet (768px) or wider in the toolbar&apos;s viewport menu to see the
                normal table.
            </StoryExplanation>
            <CollapsibleOrders
                isSelectable
                stacked={{ stackBelow: 'tablet' }}
                rowAction={{ linkAttributes: ({ row }) => ({ href: `/orders/${row.id}` as Route }) }}
            />
        </>
    ),
};

export const StackedWithRowActionOnOwnLine: Story = {
    parameters: { startViewport: 'phablet' },
    render: () => (
        <>
            <StoryExplanation>
                rowActionOnOwnLine puts a row&apos;s link on its own line below the data. The checkbox and the button
                that opens the row stay beside the data, and the whole row is still clickable. This story opens at the
                Phablet viewport (576px). The docs page doesn&apos;t, so open the story itself to see the stacked rows,
                and pick Tablet (768px) or wider in the toolbar&apos;s viewport menu to see the normal table.
            </StoryExplanation>
            <CollapsibleOrders
                isSelectable
                stacked={{ stackBelow: 'tablet', rowActionOnOwnLine: true }}
                rowAction={{ linkAttributes: ({ row }) => ({ href: `/orders/${row.id}` as Route }) }}
            />
        </>
    ),
};

export const StackedClickableRowsWithButton: Story = {
    parameters: { startViewport: 'phablet' },
    render: () => (
        <>
            <StoryExplanation>
                Click anywhere on a stacked row to open a dialog about it. This story opens at the Phablet viewport
                (576px). The docs page doesn&apos;t, so open the story itself to see the stacked rows, and pick Tablet
                (768px) or wider in the toolbar&apos;s viewport menu to see the normal table.
            </StoryExplanation>
            <OrdersWithDialog stacked={{ stackBelow: 'tablet' }} />
        </>
    ),
};

export const StackedWithFooter: Story = {
    parameters: { startViewport: 'phablet' },
    args: {
        footer: TOTAL_FOOTER,
        stacked: { stackBelow: 'tablet' },
    },
    render: args => (
        <>
            <StoryExplanation>
                The rows stack, but the footer doesn&apos;t. Give the row or cells a className to change it. This story
                opens at the Phablet viewport (576px). The docs page doesn&apos;t, so open the story itself to see the
                stacked rows, and pick Tablet (768px) or wider in the toolbar&apos;s viewport menu to see the normal
                table.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};

export const StackedWithHiddenSortSelect: Story = {
    parameters: { startViewport: 'phablet' },
    render: () => (
        <>
            <StoryExplanation>
                The table is sortable and selectable, but hideSortSelect leaves out the &quot;Sort by&quot; Select. The
                rows can&apos;t be sorted while stacked then, only by the header of the normal table. This story opens
                at the Phablet viewport (576px). The docs page doesn&apos;t, so open the story itself to see the stacked
                rows, and pick Tablet (768px) or wider in the toolbar&apos;s viewport menu to see the normal table.
            </StoryExplanation>
            <SortableOrders
                initialSortKey="number"
                isSelectable
                stacked={{ stackBelow: 'tablet', hideSortSelect: true }}
            />
        </>
    ),
};

export const StackedWithHiddenSelectAll: Story = {
    parameters: { startViewport: 'phablet' },
    render: () => (
        <>
            <StoryExplanation>
                The table is sortable and selectable, but hideSelectAll leaves out the &quot;Select all&quot; checkbox
                above the rows. Rows are still selected one by one, and the header of the normal table keeps its own
                &quot;select all&quot;. To leave it out of both, don&apos;t pass onSelectAll. This story opens at the
                Phablet viewport (576px). The docs page doesn&apos;t, so open the story itself to see the stacked rows,
                and pick Tablet (768px) or wider in the toolbar&apos;s viewport menu to see the normal table.
            </StoryExplanation>
            <SortableOrders
                initialSortKey="number"
                isSelectable
                stacked={{ stackBelow: 'tablet', hideSelectAll: true }}
            />
        </>
    ),
};

export const StackedWithHiddenControls: Story = {
    parameters: { startViewport: 'phablet' },
    render: () => (
        <>
            <StoryExplanation>
                The table is sortable and selectable, but hideControls leaves out everything above the rows. Rows are
                still selected one by one, and the header of the normal table still sorts and selects all. This story
                opens at the Phablet viewport (576px). The docs page doesn&apos;t, so open the story itself to see the
                stacked rows, and pick Tablet (768px) or wider in the toolbar&apos;s viewport menu to see the normal
                table.
            </StoryExplanation>
            <SortableOrders
                initialSortKey="number"
                isSelectable
                stacked={{ stackBelow: 'tablet', hideControls: true }}
            />
        </>
    ),
};

export const StackedEmpty: Story = {
    parameters: { startViewport: 'phablet' },
    args: {
        stacked: { stackBelow: 'tablet' },
        rows: NO_ORDERS,
    },
    render: args => (
        <>
            <StoryExplanation>
                Without rows, the message is the only thing that shows: the header is hidden while stacked. This story
                opens at the Phablet viewport (576px). The docs page doesn&apos;t, so open the story itself to see the
                stacked layout, and pick Tablet (768px) or wider in the toolbar&apos;s viewport menu to see the normal
                table.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};

export const StackedLoading: Story = {
    parameters: { startViewport: 'phablet' },
    args: {
        stacked: { stackBelow: 'tablet' },
        loading: true,
    },
    render: args => (
        <>
            <StoryExplanation>
                While loading, the animation takes the place of the stacked rows. This story opens at the Phablet
                viewport (576px). The docs page doesn&apos;t, so open the story itself to see the stacked layout, and
                pick Tablet (768px) or wider in the toolbar&apos;s viewport menu to see the normal table.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};

export const StackedWithError: Story = {
    parameters: { startViewport: 'phablet' },
    args: {
        stacked: { stackBelow: 'tablet' },
        error: true,
    },
    render: args => (
        <>
            <StoryExplanation>
                With error, the message takes the place of the stacked rows. This story opens at the Phablet viewport
                (576px). The docs page doesn&apos;t, so open the story itself to see the stacked layout, and pick Tablet
                (768px) or wider in the toolbar&apos;s viewport menu to see the normal table.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};

export const StackedControlsWhileLoading: Story = {
    parameters: { startViewport: 'phablet' },
    render: () => (
        <>
            <StoryExplanation>
                While loading, the controls above the rows stay, but do nothing. The &quot;Sort by&quot; Select is
                read-only instead of disabled, so it keeps its keyboard focus after choosing an option. The &quot;Select
                all&quot; checkbox is disabled and keeps showing its state. This story opens at the Phablet viewport
                (576px). The docs page doesn&apos;t, so open the story itself to see the stacked layout, and pick Tablet
                (768px) or wider in the toolbar&apos;s viewport menu to see the normal table.
            </StoryExplanation>
            <SortableOrders initialSortKey="number" isSelectable initialIsLoading stacked={{ stackBelow: 'tablet' }} />
        </>
    ),
};
