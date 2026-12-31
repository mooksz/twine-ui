import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { ForcedStateWrapper } from '@/.storybook/components/forced-state-wrapper/ForcedStateWrapper';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import type { SortDirection } from '@/types/sort-direction';
import { Text } from '../../text/Text';
import type { Order } from './story-examples/orders';
import { ORDERS_META } from './story-examples/orders-meta';
import { type OrderSortKey, SORTABLE_COLUMNS, sortOrders } from './story-examples/sort-orders';
import { SortableOrders } from './story-examples/sortable-orders/SortableOrders';
import { Table } from '../Table';
import type { TableSortChange } from '../types/table-sort-config';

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
    function onSortOrders(change: TableSortChange<OrderSortKey>) {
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

const meta = {
    ...ORDERS_META,
    title: 'Atoms/Table/Sortable',
    component: Table<Order>,
} satisfies Meta<typeof Table<Order>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sortable: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Click a header to sort by it, and click it again to reverse the order. The table only reports the click
                through onSort; this story sorts the rows. The active column always shows its arrow, the others show an
                icon on hover or keyboard focus, and always on a touch screen. Status has no sortableKey, so its header
                is plain text. Each sort button has a hidden description that tells a screen reader what a click does:
                &quot;Sort ascending&quot;, or &quot;Sort descending&quot; when the column is sorted ascending. A
                column&apos;s sortLabels replace those words.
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
