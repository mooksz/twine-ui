import type { Meta, StoryObj } from '@storybook/nextjs';
import type { Route } from 'next';
import { useState } from 'react';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { ForcedStateWrapper } from '@/.storybook/components/forced-state-wrapper/ForcedStateWrapper';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import type { SortDirection } from '@/types/sort-direction';
import { Button } from '../button/Button';
import { Dialog } from '../dialog/Dialog';
import { Text } from '../text/Text';
import { Table, type TableProps } from './Table';
import type { TableColumn } from './types/table-column';
import type { TableSelectableConfig } from './types/table-selectable-config';

type Order = { id: number; number: string; customer: string; date: string; status: string; total: string };

const ORDERS: Order[] = [
    { id: 1, number: '#1042', customer: 'Jane Doe', date: '3 March', status: 'Shipped', total: '€84.50' },
    { id: 2, number: '#1043', customer: 'John Smith', date: '4 March', status: 'Processing', total: '€129.00' },
    { id: 3, number: '#1044', customer: 'Alex Johnson', date: '6 March', status: 'Delivered', total: '€42.95' },
];

const NO_ORDERS: Order[] = [];

type OrderSortKey = 'number' | 'customer' | 'date' | 'total';

const SORTABLE_COLUMNS: TableColumn<Order, OrderSortKey>[] = [
    { header: 'Order', sortableKey: 'number', renderer: ({ row }) => row.number },
    { header: 'Customer', sortableKey: 'customer', renderer: ({ row }) => row.customer },
    { header: 'Date', sortableKey: 'date', renderer: ({ row }) => row.date },
    { header: 'Status', renderer: ({ row }) => row.status },
    { header: 'Total', sortableKey: 'total', renderer: ({ row }) => row.total },
];

type SortOrdersOptions = { sortKey: OrderSortKey | null; direction: SortDirection | null };

function sortOrders(options: SortOrdersOptions) {
    const { sortKey, direction } = options;

    return ORDERS.toSorted((orderA, orderB) => {
        if (!sortKey) return 0;

        const order = orderA[sortKey].localeCompare(orderB[sortKey], 'en', { numeric: true });

        return direction === 'descending' ? -order : order;
    });
}

type SortableOrdersProps = {
    initialSortKey: OrderSortKey | null;
    sortSelectLabel?: string;
    columns?: TableColumn<Order, OrderSortKey>[];
    isSelectable?: boolean;
    isSlow?: boolean;
    initialIsLoading?: boolean;
    stacked?: TableProps<Order>['stacked'];
};

function SortableOrders(props: Readonly<SortableOrdersProps>) {
    const {
        initialSortKey,
        sortSelectLabel,
        columns = SORTABLE_COLUMNS,
        isSelectable,
        isSlow,
        initialIsLoading = false,
        stacked,
    } = props;
    const [sortKey, setSortKey] = useState(initialSortKey);
    const [direction, setDirection] = useState<SortDirection | null>(initialSortKey && 'ascending');
    const [selectedItems, setSelectedItems] = useState([1]);
    const [isLoading, setIsLoading] = useState(initialIsLoading);

    const sortedOrders = sortOrders({ sortKey, direction });

    function onSortOrders(change: { sortKey: OrderSortKey; direction: SortDirection }) {
        setSortKey(change.sortKey);
        setDirection(change.direction);

        if (!isSlow) return;

        setIsLoading(true);
        setTimeout(() => setIsLoading(false), 2000);
    }

    return (
        <Table
            caption="Orders"
            stacked={stacked}
            loading={isLoading}
            rowKey="id"
            rowName="Order"
            rows={sortedOrders}
            sortable={{
                activeSortKey: sortKey,
                activeSortDirection: direction,
                onSort: onSortOrders,
                sortSelectLabel,
            }}
            selectable={
                isSelectable
                    ? {
                          referenceField: 'id',
                          selectedItems,
                          onSelect: change => setSelectedItems(change.selectedItems),
                          onSelectAll: change => setSelectedItems(change.selectedItems),
                      }
                    : undefined
            }
            columns={columns}
        />
    );
}

function isOrderSortKey(value: string | null): value is OrderSortKey {
    return value !== null && ['number', 'customer', 'date', 'total'].includes(value);
}

function OrdersSortedByUrl() {
    // Storybook has no page that follows the URL, so the story reads it again after each sort.
    const [search, setSearch] = useState(() => window.location.search);
    const searchParams = new URLSearchParams(search);
    const sortBy = searchParams.get('sortBy');
    const sortKey = isOrderSortKey(sortBy) ? sortBy : null;
    const direction = searchParams.get('sortDirection') === 'descending' ? 'descending' : 'ascending';

    const sortedOrders = sortOrders({ sortKey, direction });

    return (
        <>
            <Table
                caption="Orders"
                rowKey="id"
                rowName="Order"
                rows={sortedOrders}
                sortable={{
                    activeSortKey: sortKey,
                    activeSortDirection: sortKey && direction,
                    urlState: true,
                    onSort: () => setSearch(window.location.search),
                }}
                columns={SORTABLE_COLUMNS}
            />
            <Text>
                In the URL: sortBy={sortBy ?? 'none'}, sortDirection={searchParams.get('sortDirection') ?? 'none'}
            </Text>
        </>
    );
}

function OrdersSortedByServer() {
    const [sortKey, setSortKey] = useState<OrderSortKey | null>(null);
    const [direction, setDirection] = useState<SortDirection | null>(null);

    // Storybook has no server, so the story waits a second and then sorts the rows itself.
    function onSortOrders(change: { sortKey: OrderSortKey; direction: SortDirection }) {
        setTimeout(() => {
            setSortKey(change.sortKey);
            setDirection(change.direction);
        }, 1000);
    }

    return (
        <Table
            caption="Orders"
            rowKey="id"
            rowName="Order"
            rows={sortOrders({ sortKey, direction })}
            sortable={{
                activeSortKey: sortKey,
                activeSortDirection: direction,
                urlState: { refreshPage: true },
                onSort: onSortOrders,
            }}
            columns={SORTABLE_COLUMNS}
        />
    );
}

/** The code the URL state stories show: a real page, which a story can't have. */
const URL_STATE_IN_BROWSER_CODE = `
'use client';

const SORT_KEYS = ['number', 'customer'] as const;

// Render it inside <Suspense>: a static page needs that for useSearchParams.
export function Orders(props: Readonly<OrdersProps>) {
    const { orders } = props;
    const searchParams = useSearchParams();
    // Anyone can edit the URL, so only accept a column that can be sorted.
    const sortKey = SORT_KEYS.find(key => key === searchParams.get('sortBy')) ?? null;
    const direction = searchParams.get('sortDirection') === 'descending' ? 'descending' : 'ascending';

    return (
        <Table
            caption="Orders"
            rowKey="id"
            rows={sortOrders({ orders, sortKey, direction })}
            sortable={{
                activeSortKey: sortKey,
                activeSortDirection: sortKey && direction,
                urlState: true,
            }}
            columns={[
                { header: 'Order', sortableKey: 'number', renderer: ({ row }) => row.number },
                { header: 'Customer', sortableKey: 'customer', renderer: ({ row }) => row.customer },
            ]}
        />
    );
}
`.trim();

const URL_STATE_ON_SERVER_CODE = `
// app/orders/page.tsx
const SORT_KEYS = ['number', 'customer'] as const;

export default async function OrdersPage(props: Readonly<PageProps<'/orders'>>) {
    const { sortBy, sortDirection } = await props.searchParams;
    // Anyone can edit the URL, so only accept a column that can be sorted.
    const sortKey = SORT_KEYS.find(key => key === sortBy) ?? null;
    const direction = sortDirection === 'descending' ? 'descending' : 'ascending';
    const orders = await getOrders({ sortKey, direction });

    return (
        <Table
            caption="Orders"
            rowKey="id"
            rows={orders}
            sortable={{
                activeSortKey: sortKey,
                activeSortDirection: sortKey && direction,
                urlState: { refreshPage: true },
            }}
            columns={[
                { header: 'Order', sortableKey: 'number', renderer: ({ row }) => row.number },
                { header: 'Customer', sortableKey: 'customer', renderer: ({ row }) => row.customer },
            ]}
        />
    );
}
`.trim();

type SelectableOrdersProps = {
    initialSelectedItems: number[];
    disabledItems?: number[];
    disabled?: boolean;
    hasSelectAll?: boolean;
    selectAllPosition?: TableSelectableConfig<Order>['selectAllPosition'];
    selectAllLabel?: TableSelectableConfig<Order>['selectAllLabel'];
    selectedCountLabel?: TableSelectableConfig<Order>['selectedCountLabel'];
    rowCheckboxLabel?: string;
    stacked?: TableProps<Order>['stacked'];
};

function SelectableOrders(props: Readonly<SelectableOrdersProps>) {
    const {
        initialSelectedItems,
        disabledItems,
        disabled,
        hasSelectAll = true,
        selectAllPosition,
        selectAllLabel,
        selectedCountLabel,
        rowCheckboxLabel,
        stacked,
    } = props;
    const [selectedItems, setSelectedItems] = useState(initialSelectedItems);

    return (
        <Table
            caption="Orders"
            stacked={stacked}
            rowKey="id"
            rowName="Order"
            rows={ORDERS}
            selectable={{
                referenceField: 'id',
                selectedItems,
                onSelect: change => setSelectedItems(change.selectedItems),
                onSelectAll: hasSelectAll ? change => setSelectedItems(change.selectedItems) : undefined,
                disabledItems,
                disabled,
                selectAllPosition,
                selectAllLabel,
                selectedCountLabel,
                rowCheckboxLabel,
            }}
            columns={[
                { header: 'Order', renderer: ({ row }) => row.number },
                { header: 'Customer', renderer: ({ row }) => row.customer },
                { header: 'Date', renderer: ({ row }) => row.date },
                { header: 'Status', renderer: ({ row }) => row.status },
                { header: 'Total', renderer: ({ row }) => row.total },
            ]}
        />
    );
}

type CollapsibleOrdersProps = {
    rowAction?: TableProps<Order>['rowAction'];
    multiple?: boolean;
    hiddenUntilFound?: boolean;
    isSelectable?: boolean;
    stacked?: TableProps<Order>['stacked'];
};

function CollapsibleOrders(props: Readonly<CollapsibleOrdersProps>) {
    const { rowAction, multiple, hiddenUntilFound, isSelectable, stacked } = props;
    const [sortKey, setSortKey] = useState<'number' | 'customer'>('number');
    const [direction, setDirection] = useState<SortDirection>('ascending');
    const [selectedItems, setSelectedItems] = useState<number[]>([]);

    const sortedOrders = sortOrders({ sortKey, direction });

    return (
        <Table
            caption="Orders"
            stacked={stacked}
            rowKey="id"
            rowName="Order"
            rows={sortedOrders}
            sortable={{
                activeSortKey: sortKey,
                activeSortDirection: direction,
                onSort: change => {
                    setSortKey(change.sortKey);
                    setDirection(change.direction);
                },
            }}
            selectable={
                isSelectable
                    ? {
                          referenceField: 'id',
                          selectedItems,
                          onSelect: change => setSelectedItems(change.selectedItems),
                      }
                    : undefined
            }
            rowAction={rowAction}
            collapsibleRow={{
                multiple,
                hiddenUntilFound,
                renderer: ({ row }) => (
                    <Text noMarginBottom>
                        {row.customer} placed this order on {row.date}. We send an e-mail when its status changes.
                    </Text>
                ),
            }}
            columns={[
                { header: 'Order', sortableKey: 'number', renderer: ({ row }) => row.number },
                { header: 'Customer', sortableKey: 'customer', renderer: ({ row }) => row.customer },
                { header: 'Status', renderer: ({ row }) => row.status },
                { header: 'Total', renderer: ({ row }) => row.total },
            ]}
        />
    );
}

type OrdersWithDialogProps = {
    stacked?: TableProps<Order>['stacked'];
};

function OrdersWithDialog(props: Readonly<OrdersWithDialogProps>) {
    const { stacked } = props;
    const [openOrder, setOpenOrder] = useState<Order>(ORDERS[0]);
    const [isOpen, setIsOpen] = useState(false);

    function openDialog(order: Order) {
        setOpenOrder(order);
        setIsOpen(true);
    }

    return (
        <>
            <Table
                caption="Orders"
                stacked={stacked}
                rowKey="id"
                rowName="Order"
                rows={ORDERS}
                rowAction={{
                    type: 'button',
                    buttonAttributes: ({ row }) => ({ 'aria-haspopup': 'dialog', onClick: () => openDialog(row) }),
                }}
                columns={[
                    { header: 'Order', renderer: ({ row }) => row.number },
                    { header: 'Customer', renderer: ({ row }) => row.customer },
                    { header: 'Total', renderer: ({ row }) => row.total },
                ]}
            />
            <Dialog open={isOpen} onOpenChange={setIsOpen} title={`Order ${openOrder.number}`}>
                <Text noMarginBottom>
                    {openOrder.customer} placed this order on {openOrder.date}.
                </Text>
            </Dialog>
        </>
    );
}

function SavingOrders() {
    const [isSaving, setIsSaving] = useState(false);

    function onClickSaveButton() {
        setIsSaving(true);
        setTimeout(() => setIsSaving(false), 2000);
    }

    return (
        <>
            <ExampleGroup layout="full-width">
                <SelectableOrders initialSelectedItems={[1, 3]} disabledItems={[2]} disabled={isSaving} />
            </ExampleGroup>
            <ExampleGroup>
                <Button loading={isSaving} onClick={onClickSaveButton}>
                    Save
                </Button>
            </ExampleGroup>
        </>
    );
}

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
    title: 'Atoms/Table',
    component: Table<Order>,
    args: {
        caption: 'Orders',
        rowKey: 'id',
        rows: ORDERS,
        columns: [
            { header: 'Order', renderer: ({ row }) => row.number },
            { header: 'Customer', renderer: ({ row }) => row.customer },
            { header: 'Date', renderer: ({ row }) => row.date },
            { header: 'Status', renderer: ({ row }) => row.status },
            { header: 'Total', renderer: ({ row }) => row.total },
        ],
    },
    parameters: {
        nextjs: { appDirectory: true },
    },
    argTypes: {
        columns: { control: false },
        rows: { control: false },
        noDataRender: { control: false },
        loadingRender: { control: false },
        errorRender: { control: false },
        collapsibleRow: { control: false },
        rowAction: { control: false },
        footer: { control: false },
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

export const Sortable: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Click a header to sort by it, and click it again to reverse the order. The table only reports the click
                through onSort; this story sorts the rows. The active column always shows its arrow, the others show an
                icon on hover or keyboard focus, and always on a touch screen. Status has no sortableKey, so its header
                is plain text.
            </StoryExplanation>
            <SortableOrders initialSortKey="number" />
        </>
    ),
};

export const SortableWithoutActiveSort: Story = {
    render: () => (
        <>
            <StoryExplanation>
                The rows start in an order that isn&apos;t a column, so activeSortKey and activeSortDirection are null
                and no header shows an arrow. The first click on a header sorts by it, ascending.
            </StoryExplanation>
            <SortableOrders initialSortKey={null} />
        </>
    ),
};

export const SortableWithLoading: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Click a header: the sort takes two seconds, as if the rows come from a server. Meanwhile every header is
                dimmed and the sort buttons do nothing, so quick clicks don&apos;t start several requests. The clicked
                one keeps its keyboard focus. This only works because the story turns loading on in onSort itself,
                before the request would start.
            </StoryExplanation>
            <SortableOrders initialSortKey="number" isSlow />
        </>
    ),
};

export const SortableWithUrlStateInBrowser: Story = {
    parameters: {
        docs: { source: { code: URL_STATE_IN_BROWSER_CODE, language: 'tsx' } },
    },
    render: () => (
        <>
            <StoryExplanation>
                Click a header: with urlState on and refreshPage off, the table saves the sort in the URL, without
                refreshing the page from the server. It replaces the history entry instead of adding one, and calls
                onSort.
            </StoryExplanation>
            <OrdersSortedByUrl />
        </>
    ),
};

export const SortableWithUrlStateOnServer: Story = {
    parameters: {
        docs: { source: { code: URL_STATE_ON_SERVER_CODE, language: 'tsx' } },
    },
    render: () => (
        <>
            <StoryExplanation>
                Click a header: with urlState and refreshPage on, the table saves the sort in the URL and refreshes the
                page from the server, which can then send the rows in the new order. It replaces the history entry
                instead of adding one, and calls onSort. Storybook has no server, so in this story the URL doesn&apos;t
                change and the rows are sorted after a second.
            </StoryExplanation>
            <OrdersSortedByServer />
        </>
    ),
};

export const SortableStates: Story = {
    parameters: {
        pseudo: {
            hover: '[data-state="hover"] button',
            focusVisible: '[data-state="focus"] button',
        },
    },
    render: () => (
        <>
            <StoryExplanation>
                Every sortable header in a state at once. Order is the active column, so it shows its arrow in each
                state; the other headers only show their icon on hover and focus. Disabled is what they look like while
                the table is loading.
            </StoryExplanation>
            {(['default', 'hover', 'focus'] as const).map(state => (
                <ExampleGroup key={state} title={state} layout="full-width">
                    <ForcedStateWrapper state={state}>
                        <SortableOrders initialSortKey="number" />
                    </ForcedStateWrapper>
                </ExampleGroup>
            ))}
            <ExampleGroup title="disabled" layout="full-width">
                <SortableOrders initialSortKey="number" initialIsLoading />
            </ExampleGroup>
        </>
    ),
};

export const Selectable: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Tick a row to select it, or the checkbox in the header to select every row shown. The header&apos;s
                checkbox shows a dash while only some rows are ticked. The table only reports the change through
                onSelect and onSelectAll; this story keeps the selection. The table names each checkbox for screen
                readers: &quot;Select&quot; plus the row&apos;s name. Here rowName is &quot;Order&quot;, so the first
                one is &quot;Select #1042&quot;. See the Row Name story for how to choose the row&apos;s name. After
                each change, a screen reader also reads out how many orders are selected: &quot;{'{count}'}{' '}
                selected&quot; by default.
            </StoryExplanation>
            <SelectableOrders initialSelectedItems={[1]} />
        </>
    ),
};

export const SelectableWithSelectedCountLabel: Story = {
    render: () => (
        <>
            <StoryExplanation>
                When the selection changes, a screen reader reads out a hidden text: &quot;{'{count}'} selected&quot; by
                default. selectedCountLabel replaces it. Here it&apos;s a callback that makes it &quot;{'{count}'}{' '}
                orders selected&quot;. Turn on a screen reader and tick a second order: it reads out &quot;2 orders
                selected&quot;.
            </StoryExplanation>
            <SelectableOrders
                initialSelectedItems={[1]}
                selectedCountLabel={({ selectedCount }) => `${selectedCount} orders selected`}
            />
        </>
    ),
};

export const SelectableWithSelectAllAtBottom: Story = {
    render: () => (
        <>
            <StoryExplanation>
                With selectAllPosition set to &quot;bottom&quot;, the checkbox that selects every row is the first row
                of the footer, with a visible label. The header has none.
            </StoryExplanation>
            <SelectableOrders initialSelectedItems={[1]} selectAllPosition="bottom" />
        </>
    ),
};

export const SelectableWithSelectAllAtTopAndBottom: Story = {
    render: () => (
        <>
            <StoryExplanation>
                With selectAllPosition set to &quot;both&quot;, there&apos;s a checkbox in the header and one in the
                footer. Tick one of them: the other one follows. selectAllLabel is a callback here, so only the one at
                the bottom shows how many orders are selected.
            </StoryExplanation>
            <SelectableOrders
                initialSelectedItems={[1]}
                selectAllPosition="both"
                selectAllLabel={({ position, selectedCount }) =>
                    position === 'bottom' ? `Select all (${selectedCount} selected)` : 'Select all'
                }
            />
        </>
    ),
};

export const SelectableWithoutSelectAll: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Without onSelectAll, the header has no checkbox: rows are only selected one by one.
            </StoryExplanation>
            <SelectableOrders initialSelectedItems={[1]} hasSelectAll={false} />
        </>
    ),
};

export const SelectableWithDisabledRows: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Order #1043 is in disabledItems, so it can&apos;t be selected. The header&apos;s checkbox skips it and
                only looks at the enabled orders, #1042 and #1044: empty when neither is selected, a dash when one is,
                and a tick when both are.
            </StoryExplanation>
            <SelectableOrders initialSelectedItems={[]} disabledItems={[2]} />
        </>
    ),
};

export const SelectableWithAllRowsDisabled: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Every order is in disabledItems, so none can be selected or deselected. The header has no checkbox,
                because there&apos;s nothing for it to select. Order #1042 was already selected and stays that way.
            </StoryExplanation>
            <SelectableOrders initialSelectedItems={[1]} disabledItems={[1, 2, 3]} />
        </>
    ),
};

export const SelectableDisabledWhileSaving: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Click Save: the story turns disabled on for two seconds, which greys out every checkbox without changing
                its state. The header&apos;s checkbox has a tick, because both enabled orders, #1042 and #1044, are
                selected. Order #1043 doesn&apos;t count, because it&apos;s in disabledItems. The tick stays while
                saving: disabled only locks the checkboxes, it doesn&apos;t change which orders count.
            </StoryExplanation>
            <SavingOrders />
        </>
    ),
};

export const Collapsible: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Click the arrow at the end of a row to open more content below it. One row is open at a time, so opening
                a row closes the other one. The table names each button for screen readers: &quot;More info about&quot;
                plus the row&apos;s name. Here rowName is &quot;Order&quot;, so the first one is &quot;More info about
                #1042&quot;. See the Row Name story for how to choose the row&apos;s name. The column is read as
                &quot;More info&quot;. With a label: &quot;Delivery details of&quot; and a header: &quot;Delivery
                details&quot;, it will read &quot;Delivery details of #1042&quot; and &quot;Delivery details&quot;.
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
                is &quot;Order&quot;, so the first one is &quot;View #1042&quot;. See the Row Name story for how to
                choose the row&apos;s name. The column is read as &quot;View&quot;. Both texts can be replaced, with
                label and header. The links lead to pages that don&apos;t exist in Storybook.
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
                &quot;View #1042&quot;. See the Row Name story for how to choose the row&apos;s name.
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

export const Footer: Story = {
    args: {
        footer: {
            rows: [
                {
                    cells: [
                        {
                            renderer: 'All orders',
                            cellAttributes: ({ columnCount }) => ({ colSpan: columnCount - 1 }),
                        },
                        { renderer: '€256.45' },
                    ],
                },
            ],
        },
    },
    render: args => (
        <>
            <StoryExplanation>
                You build the footer by hand: footer.rows is a list of rows, and each row has a list of cells. A cell
                shows its renderer, and its cellAttributes go on the td, e.g. a colSpan or a className. Both can also be
                a function that receives the columnCount. Here, the first cell uses it to span every column but the
                last. The columnCount includes the columns the table adds itself, like the one with checkboxes.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};

export const FooterWithSeveralRows: Story = {
    args: {
        footer: {
            rows: [
                { cells: [{ renderer: 'Excluding VAT', cellAttributes: { colSpan: 4 } }, { renderer: '€211.94' }] },
                { cells: [{ renderer: '21% VAT', cellAttributes: { colSpan: 4 } }, { renderer: '€44.51' }] },
                { cells: [{ renderer: 'All orders', cellAttributes: { colSpan: 4 } }, { renderer: '€256.45' }] },
            ],
        },
    },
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
                toolbar&apos;s viewport menu to see the normal table, where the sort buttons don&apos;t use these texts.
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
        ...Footer.args,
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
