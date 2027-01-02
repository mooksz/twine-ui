// Generated from Table.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { Route } from 'next';
import { useState } from 'react';
import { runAxe } from '@/utils/run-axe';
import { DICTIONARIES } from '@/dictionary/dictionaries';
import { Table } from './Table';
import css from './Table.module.scss';
import collapsibleButtonCellCss from './body-row/collapsible-button-cell/CollapsibleButtonCell.module.scss';
import rowActionCellCss from './body-row/row-action-cell/RowActionCell.module.scss';
import selectCellCss from './body-row/select-cell/SelectCell.module.scss';
import type { TableColumn } from './types/table-column';
import type { TableCollapsibleRowConfig } from './types/table-collapsible-row-config';
import type { TableRowActionConfig } from './types/table-row-action-config';
import type { TableSelectableConfig } from './types/table-selectable-config';
import type { TableSortChange, TableSortConfig } from './types/table-sort-config';
import type { TableStackedConfig } from './types/table-stacked-config';

const { t } = DICTIONARIES.en;

const router = { replace: jest.fn() };

jest.mock('next/navigation', () => ({ __esModule: true, useRouter: () => router }));

type Person = { id: number; name: string; age: number };

const PEOPLE: Person[] = [
    { id: 1, name: 'Jane Doe', age: 34 },
    { id: 2, name: 'John Smith', age: 27 },
];

const NOBODY: Person[] = [];

/** Their headers are typed as `string`, so TypeScript doesn't check a `rowName` against them. */
const PEOPLE_COLUMNS: TableColumn<Person>[] = [
    { header: 'Name', renderer: ({ row }) => row.name },
    { header: 'Age', renderer: ({ row }) => row.age },
];

/** The browser fires `beforematch` on the hidden element in which its page search finds text. */
function findInPage(element: HTMLElement) {
    act(() => {
        element.dispatchEvent(new Event('beforematch', { bubbles: true }));
    });
}

type StackedPeopleProps = { stacked: TableStackedConfig };

function StackedPeople(props: Readonly<StackedPeopleProps>) {
    const { stacked } = props;

    return (
        <Table
            caption="People"
            stacked={stacked}
            rowKey="id"
            rows={PEOPLE}
            selectable={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn() }}
            collapsibleRow={{ renderer: 'Extra content' }}
            rowAction={{ type: 'button', buttonAttributes: { onClick: jest.fn() } }}
            columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
        />
    );
}

function SortablePeople() {
    const [sort, setSort] = useState<TableSortChange | null>(null);

    return (
        <Table
            caption="People"
            rowKey="id"
            rows={PEOPLE}
            sortable={{
                activeSortKey: sort && sort.sortKey,
                activeSortDirection: sort && sort.direction,
                onSort: setSort,
            }}
            columns={[{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }]}
        />
    );
}

type PeopleWithSelectAllPositionProps = Pick<TableSelectableConfig<Person>, 'selectAllPosition'> & {
    stacked?: TableStackedConfig;
    loading?: boolean;
    error?: boolean;
};

function PeopleWithSelectAllPosition(props: Readonly<PeopleWithSelectAllPositionProps>) {
    const { selectAllPosition, stacked, loading, error } = props;
    const [selectedItems, setSelectedItems] = useState<number[]>([]);

    return (
        <Table
            caption="People"
            stacked={stacked}
            loading={loading}
            error={error}
            rowKey="id"
            rows={PEOPLE}
            selectable={{
                referenceField: 'id',
                selectedItems,
                onSelect: change => setSelectedItems(change.selectedItems),
                onSelectAll: change => setSelectedItems(change.selectedItems),
                selectAllPosition,
                selectAllLabel: ({ position }) => `Select all at the ${position}`,
            }}
            columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
        />
    );
}

type RetryPeopleProps = { stacked?: TableStackedConfig };

function RetryPeople(props: Readonly<RetryPeopleProps>) {
    const { stacked } = props;
    const [loading, setLoading] = useState(false);

    return (
        <Table
            caption="People"
            stacked={stacked}
            rowKey="id"
            rows={PEOPLE}
            loading={loading}
            error
            errorRender={
                <button type="button" onClick={() => setLoading(true)}>
                    Try again
                </button>
            }
            columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
        />
    );
}

type PeopleWithSelectedCountProps = Pick<TableSelectableConfig<Person>, 'selectedCountLabel'>;

function PeopleWithSelectedCount(props: Readonly<PeopleWithSelectedCountProps>) {
    const { selectedCountLabel } = props;
    const [selectedItems, setSelectedItems] = useState<number[]>([]);

    return (
        <Table
            caption="People"
            rowKey="id"
            rows={PEOPLE}
            selectable={{
                referenceField: 'id',
                selectedItems,
                onSelect: change => setSelectedItems(change.selectedItems),
                onSelectAll: change => setSelectedItems(change.selectedItems),
                selectAllLabel: ({ selectedCount }) => `${selectedCount} selected`,
                selectedCountLabel,
            }}
            columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
        />
    );
}

describe('Table', () => {
    beforeEach(() => {
        jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: 'https://example.com' });
    });

    afterEach(() => {
        jest.restoreAllMocks();
        jest.restoreAllMocks();
        router.replace.mockClear();
    });

    it('renders a header per column and a cell per column in each row', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                columns={[
                    { header: 'Name', renderer: ({ row }) => row.name },
                    { header: 'Age', renderer: ({ row }) => row.age },
                ]}
            />,
        );

        const nameHeader = screen.getByRole('columnheader', { name: 'Name' });
        const ageHeader = screen.getByRole('columnheader', { name: 'Age' });
        const janeRow = screen.getByRole('row', { name: 'Jane Doe 34' });
        const johnRow = screen.getByRole('row', { name: 'John Smith 27' });

        expect(nameHeader).toBeInTheDocument();
        expect(ageHeader).toBeInTheDocument();
        expect(janeRow).toBeInTheDocument();
        expect(johnRow).toBeInTheDocument();
    });

    it('gives each column its width and minimum width, without a style attribute', () => {
        const { container } = render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                columns={[
                    { header: 'Name', width: '30%', minWidth: '200px', renderer: ({ row }) => row.name },
                    { header: 'Age', width: 'calc(70% - 16px)', renderer: ({ row }) => row.age },
                ]}
            />,
        );

        const nameHeader = screen.getByRole('columnheader', { name: 'Name' });
        const ageHeader = screen.getByRole('columnheader', { name: 'Age' });
        const elementsWithStyle = container.querySelectorAll('[style]');

        expect(nameHeader).toHaveStyle({ width: '30%', minWidth: '200px' });
        expect(ageHeader).toHaveStyle({ width: 'calc(70% - 16px)' });
        expect(elementsWithStyle).toHaveLength(0);
    });

    it('takes a width written over more than one line', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                columns={[
                    { header: 'Name', width: 'calc(\n30% - 16px\n)', renderer: ({ row }) => row.name },
                    { header: 'Age', width: '60%', renderer: ({ row }) => row.age },
                ]}
            />,
        );

        const [nameHeader, ageHeader] = screen.getAllByRole('columnheader');

        expect(nameHeader).toHaveStyle({ width: 'calc(30% - 16px)' });
        expect(ageHeader).toHaveStyle({ width: '60%' });
    });

    it('keeps its own column widths next to another table', () => {
        render(
            <>
                <Table
                    caption="People"
                    rowKey="id"
                    rows={PEOPLE}
                    columns={[{ header: 'Name', width: '30%', renderer: ({ row }) => row.name }]}
                />
                <Table
                    caption="Members"
                    rowKey="id"
                    rows={PEOPLE}
                    columns={[{ header: 'Name', width: '60%', renderer: ({ row }) => row.name }]}
                />
            </>,
        );

        const [peopleHeader, membersHeader] = screen.getAllByRole('columnheader');

        expect(peopleHeader).toHaveStyle({ width: '30%' });
        expect(membersHeader).toHaveStyle({ width: '60%' });
    });

    it('names the table by its caption, hidden visually by default', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const table = screen.getByRole('table', { name: 'People' });
        const caption = within(table).getByText('People');

        expect(caption).toHaveClass('sr-only');
    });

    it('shows the caption with showCaption', () => {
        render(
            <Table
                caption="People"
                showCaption
                rowKey="id"
                rows={PEOPLE}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const table = screen.getByRole('table', { name: 'People' });
        const caption = within(table).getByText('People');

        expect(caption).not.toHaveClass('sr-only');
    });

    it('shows one row spanning every column when there are no rows', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={NOBODY}
                columns={[
                    { header: 'Name', renderer: ({ row }) => row.name },
                    { header: 'Age', renderer: ({ row }) => row.age },
                ]}
            />,
        );

        const emptyCell = screen.getByRole('cell', { name: t('table.noResults') });

        expect(emptyCell).toHaveAttribute('colspan', '2');
    });

    it('replaces the empty message with noDataRender', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={NOBODY}
                noDataRender={<button type="button">Add a person</button>}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const addButton = screen.getByRole('button', { name: 'Add a person' });
        const emptyMessage = screen.queryByText(t('table.noResults'));

        expect(addButton).toBeInTheDocument();
        expect(emptyMessage).not.toBeInTheDocument();
    });

    it('passes tableAttributes on to the table', () => {
        render(
            <Table
                caption="People"
                tableAttributes={{ id: 'people' }}
                rowKey="id"
                rows={PEOPLE}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const table = screen.getByRole('table');

        expect(table).toHaveAttribute('id', 'people');
    });

    it('passes headAttributes on to the head and bodyAttributes on to the body', () => {
        render(
            <Table
                caption="People"
                headAttributes={{ id: 'people-head' }}
                bodyAttributes={{ id: 'people-body' }}
                rowKey="id"
                rows={PEOPLE}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const head = screen.getByRole('row', { name: 'Name' }).parentElement;
        const body = screen.getByRole('row', { name: 'Jane Doe' }).parentElement;

        expect(head).toHaveAttribute('id', 'people-head');
        expect(body).toHaveAttribute('id', 'people-body');
    });

    it("keeps its own class next to tableAttributes' className", () => {
        render(
            <Table
                caption="People"
                tableAttributes={{ className: 'extra' }}
                rowKey="id"
                rows={PEOPLE}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const table = screen.getByRole('table');

        expect(table).toHaveClass(css.table, 'extra');
    });

    it('passes wrapperAttributes on to the box the table scrolls in', () => {
        render(
            <Table
                caption="People"
                wrapperAttributes={{ id: 'people-wrapper' }}
                rowKey="id"
                rows={PEOPLE}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const wrapper = screen.getByRole('table').parentElement;

        expect(wrapper).toHaveAttribute('id', 'people-wrapper');
    });

    it("keeps its own class next to wrapperAttributes' className", () => {
        render(
            <Table
                caption="People"
                wrapperAttributes={{ className: 'extra' }}
                rowKey="id"
                rows={PEOPLE}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const wrapper = screen.getByRole('table').parentElement;

        expect(wrapper).toHaveClass(css.wrapper, 'extra');
    });

    it('names each row by its rowName column', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rowName="Name"
                rows={PEOPLE}
                columns={[
                    { header: 'Name', renderer: ({ row }) => row.name },
                    { header: 'Age', renderer: ({ row }) => row.age },
                ]}
            />,
        );

        const janeRow = screen.getByRole('row', { name: 'Jane Doe' });
        const johnRow = screen.getByRole('row', { name: 'John Smith' });

        expect(janeRow).toBeInTheDocument();
        expect(johnRow).toBeInTheDocument();
    });

    it('names each row and its checkbox by several rowName columns, in the order of the columns', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rowName={['City', 'Name']}
                rows={[{ id: 1, name: 'Jane Doe', age: 34, city: 'London' }]}
                selectable={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn() }}
                columns={[
                    { header: 'Name', renderer: ({ row }) => row.name },
                    { header: 'Age', renderer: ({ row }) => row.age },
                    { header: 'City', renderer: ({ row }) => row.city },
                ]}
            />,
        );

        const row = screen.getByRole('row', { name: 'Jane Doe London' });
        const checkbox = screen.getByRole('checkbox', { name: 'Select Jane Doe London' });
        const nameHeader = screen.getByRole('rowheader', { name: 'Jane Doe' });
        const cityHeader = screen.getByRole('rowheader', { name: 'London' });
        const ageCell = screen.getByRole('cell', { name: '34' });

        expect(row).toBeInTheDocument();
        expect(checkbox).toBeInTheDocument();
        expect(nameHeader).toBeInTheDocument();
        expect(cityHeader).toBeInTheDocument();
        expect(ageCell).toBeInTheDocument();
    });

    it('names each row by its cells without the omitFromRowName columns when there is no rowName', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                columns={[
                    { header: 'Name', renderer: ({ row }) => row.name },
                    { header: 'Age', renderer: ({ row }) => row.age },
                    {
                        header: 'Actions',
                        omitFromRowName: true,
                        renderer: () => <button type="button">Edit</button>,
                    },
                ]}
            />,
        );

        const janeRow = screen.getByRole('row', { name: 'Jane Doe 34' });
        const rowHeader = screen.queryByRole('rowheader');

        expect(janeRow).toBeInTheDocument();
        expect(rowHeader).not.toBeInTheDocument();
    });

    it('names each row by all its cells when rowName is an empty list', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rowName={[]}
                rows={PEOPLE}
                columns={[
                    { header: 'Name', renderer: ({ row }) => row.name },
                    { header: 'Age', renderer: ({ row }) => row.age },
                ]}
            />,
        );

        const janeRow = screen.getByRole('row', { name: 'Jane Doe 34' });
        const rowHeader = screen.queryByRole('rowheader');

        expect(janeRow).toBeInTheDocument();
        expect(rowHeader).not.toBeInTheDocument();
    });

    it('logs an error when no column matches rowName', () => {
        const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

        render(<Table caption="People" rowKey="id" rowName="Nmae" rows={PEOPLE} columns={PEOPLE_COLUMNS} />);

        expect(consoleError).toHaveBeenCalledWith(
            'Table "People": rowName "Nmae" doesn\'t match the header of any column.',
        );
    });

    it('logs an error for each rowName column that does not exist', () => {
        const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

        render(
            <Table
                caption="People"
                rowKey="id"
                rowName={['Nmae', 'Age', 'Ctiy']}
                rows={PEOPLE}
                columns={PEOPLE_COLUMNS}
            />,
        );

        expect(consoleError).toHaveBeenCalledTimes(2);
        expect(consoleError).toHaveBeenCalledWith(
            'Table "People": rowName "Nmae" doesn\'t match the header of any column.',
        );
        expect(consoleError).toHaveBeenCalledWith(
            'Table "People": rowName "Ctiy" doesn\'t match the header of any column.',
        );
    });

    it('logs no error in production when no column matches rowName', () => {
        jest.replaceProperty(process, 'env', { ...process.env, NODE_ENV: 'production' });
        const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

        render(<Table caption="People" rowKey="id" rowName="Nmae" rows={PEOPLE} columns={PEOPLE_COLUMNS} />);

        expect(consoleError).not.toHaveBeenCalled();
    });

    it('only types a rowName that is one of the headers with inline columns', () => {
        const tables = [
            <Table
                key="one"
                caption="People"
                rowKey="id"
                // @ts-expect-error: no column has this header
                rowName="Nmae"
                rows={PEOPLE}
                columns={[
                    { header: 'Name', renderer: ({ row }) => row.name },
                    { header: 'Age', renderer: ({ row }) => row.age },
                ]}
            />,
            <Table
                key="several"
                caption="People"
                rowKey="id"
                // @ts-expect-error: no column has the second header
                rowName={['Name', 'Aeg']}
                rows={PEOPLE}
                columns={[
                    { header: 'Name', renderer: ({ row }) => row.name },
                    { header: 'Age', renderer: ({ row }) => row.age },
                ]}
            />,
        ];

        expect(tables).toBeDefined();
    });

    it('only types a rowName that is one of the headers with columns declared as const', () => {
        const columns = [
            { header: 'Name', renderer: ({ row }) => row.name },
            { header: 'Age', renderer: ({ row }) => row.age },
        ] as const satisfies TableColumn<Person>[];

        const tables = [
            <Table key="known" caption="People" rowKey="id" rowName="Name" rows={PEOPLE} columns={columns} />,
            // @ts-expect-error: no column has this header
            <Table key="unknown" caption="People" rowKey="id" rowName="Nmae" rows={PEOPLE} columns={columns} />,
        ];

        expect(tables).toBeDefined();
    });

    it('logs one error for each header that several columns have', () => {
        const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                columns={[
                    { header: 'Name', renderer: ({ row }) => row.name },
                    { header: 'Age', renderer: ({ row }) => row.age },
                    { header: 'Name', renderer: ({ row }) => row.name },
                    { header: 'Name', renderer: ({ row }) => row.name },
                ]}
            />,
        );

        const tableErrors = consoleError.mock.calls.filter(([message]) => String(message).startsWith('Table'));

        expect(tableErrors).toEqual([
            ['Table "People": several columns have the header "Name". Give each column its own header.'],
        ]);
    });

    it('logs no error in production when several columns have the same header', () => {
        jest.replaceProperty(process, 'env', { ...process.env, NODE_ENV: 'production' });
        const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                columns={[
                    { header: 'Name', renderer: ({ row }) => row.name },
                    { header: 'Name', renderer: ({ row }) => row.name },
                ]}
            />,
        );

        // React's development build, which the specs run on, logs its own error for the double key.
        expect(consoleError).not.toHaveBeenCalledWith(expect.stringContaining('several columns have the header'));
    });

    it('logs no error when a column matches rowName', () => {
        const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

        render(
            <Table
                caption="People"
                rowKey="id"
                rowName="Name"
                rows={PEOPLE}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        expect(consoleError).not.toHaveBeenCalled();
    });

    it('sorts by the clicked header and marks only the active one', async () => {
        const user = userEvent.setup();
        const onSort = jest.fn();

        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                sortable={{ activeSortKey: 'name', activeSortDirection: 'ascending', onSort }}
                columns={[
                    { header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name },
                    { header: 'Age', sortableKey: 'age', renderer: ({ row }) => row.age },
                ]}
            />,
        );

        const nameHeader = screen.getByRole('columnheader', { name: 'Name' });
        const ageHeader = screen.getByRole('columnheader', { name: 'Age' });
        const ageSortButton = screen.getByRole('button', { name: 'Age' });

        await user.click(ageSortButton);

        expect(onSort).toHaveBeenCalledWith({ sortKey: 'age', direction: 'ascending' });
        expect(nameHeader).toHaveAttribute('aria-sort', 'ascending');
        expect(ageHeader).not.toHaveAttribute('aria-sort');
    });

    it('saves the sort in the URL with urlState, replacing the history entry and keeping the rest of the URL', async () => {
        window.history.replaceState(null, '', '/people?page=2#list');

        const user = userEvent.setup();
        const historyLength = window.history.length;

        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                sortable={{ activeSortKey: 'name', activeSortDirection: 'ascending', urlState: true }}
                columns={[
                    { header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name },
                    { header: 'Age', sortableKey: 'age', renderer: ({ row }) => row.age },
                ]}
            />,
        );

        const nameSortButton = screen.getByRole('button', { name: 'Name' });

        await user.click(nameSortButton);

        expect(window.location.pathname).toBe('/people');
        expect(window.location.search).toBe('?page=2&sortBy=name&sortDirection=descending');
        expect(window.location.hash).toBe('#list');
        expect(window.history.length).toBe(historyLength);
        expect(router.replace).not.toHaveBeenCalled();
    });

    it('saves the sort in its own params with sortByParam and sortDirectionParam, next to those of another table', async () => {
        window.history.replaceState(null, '', '/people?sortBy=city&sortDirection=ascending');

        const user = userEvent.setup();

        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                sortable={{
                    activeSortKey: null,
                    activeSortDirection: null,
                    urlState: { sortByParam: 'peopleSortBy', sortDirectionParam: 'peopleSortDirection' },
                }}
                columns={[{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }]}
            />,
        );

        const sortButton = screen.getByRole('button');

        await user.click(sortButton);

        expect(window.location.search).toBe(
            '?sortBy=city&sortDirection=ascending&peopleSortBy=name&peopleSortDirection=ascending',
        );
    });

    it('re-renders the page from the server with refreshPage, without scrolling to the top', async () => {
        window.history.replaceState(null, '', '/people?page=2#list');

        const user = userEvent.setup();

        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                sortable={{ activeSortKey: null, activeSortDirection: null, urlState: { refreshPage: true } }}
                columns={[{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }]}
            />,
        );

        const sortButton = screen.getByRole('button');

        await user.click(sortButton);

        expect(router.replace).toHaveBeenCalledTimes(1);
        expect(router.replace).toHaveBeenCalledWith('?page=2&sortBy=name&sortDirection=ascending#list', {
            scroll: false,
        });
    });

    it('saves the sort chosen in the stacked "Sort by" Select in the URL, and still calls onSort', async () => {
        window.history.replaceState(null, '', '/people');

        const user = userEvent.setup();
        const onSort = jest.fn();

        render(
            <Table
                caption="People"
                stacked={{ stackBelow: 'tablet' }}
                rowKey="id"
                rows={PEOPLE}
                sortable={{ activeSortKey: null, activeSortDirection: null, urlState: true, onSort }}
                columns={[{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }]}
            />,
        );

        const sortSelect = screen.getByRole('combobox');

        await user.click(sortSelect);

        const descendingOption = await screen.findByRole('option', { name: 'Name (descending)' });

        await user.click(descendingOption);

        expect(window.location.search).toBe('?sortBy=name&sortDirection=descending');
        expect(onSort).toHaveBeenCalledTimes(1);
        expect(onSort).toHaveBeenCalledWith({ sortKey: 'name', direction: 'descending' });
    });

    it('only types sortable without onSort when urlState is on', () => {
        const sortable = { activeSortKey: null, activeSortDirection: null };
        const configs: TableSortConfig<Person>[] = [
            { ...sortable, urlState: true },
            { ...sortable, urlState: { refreshPage: true } },
            { ...sortable, urlState: Boolean(PEOPLE.length), onSort: jest.fn() },
            // @ts-expect-error: without urlState, only onSort can sort the rows
            { ...sortable },
            // @ts-expect-error: with urlState off, only onSort can sort the rows
            { ...sortable, urlState: false },
        ];

        expect(configs).toBeDefined();
    });

    it('passes sortButtonAttributes on to every sort button and sortSelectAttributes on to the "Sort by" Select', () => {
        render(
            <Table
                caption="People"
                stacked={{ stackBelow: 'tablet' }}
                rowKey="id"
                rows={PEOPLE}
                sortable={{
                    activeSortKey: 'name',
                    activeSortDirection: 'ascending',
                    onSort: jest.fn(),
                    sortButtonAttributes: { lang: 'en' },
                    sortSelectAttributes: { id: 'sort-select' },
                }}
                columns={[
                    { header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name },
                    { header: 'Age', sortableKey: 'age', renderer: ({ row }) => row.age },
                ]}
            />,
        );

        const nameSortButton = screen.getByRole('button', { name: 'Name' });
        const ageSortButton = screen.getByRole('button', { name: 'Age' });
        const sortSelect = screen.getByRole('combobox');

        expect(nameSortButton).toHaveAttribute('lang', 'en');
        expect(ageSortButton).toHaveAttribute('lang', 'en');
        expect(sortSelect).toHaveAttribute('id', 'sort-select');
    });

    it('describes what the next click on a sort button does, and changes it after a sort', async () => {
        const user = userEvent.setup();

        render(<SortablePeople />);

        const nameSortButton = screen.getByRole('button', { name: 'Name' });

        expect(nameSortButton).toHaveAccessibleDescription('Sort ascending');

        await user.click(nameSortButton);

        expect(nameSortButton).toHaveAccessibleDescription('Sort descending');

        await user.click(nameSortButton);

        expect(nameSortButton).toHaveAccessibleDescription('Sort ascending');
    });

    it("keeps the aria-describedby of sortButtonAttributes next to the sort button's own description", () => {
        render(
            <>
                <p id="sort-help">Only sorts this page.</p>
                <Table
                    caption="People"
                    rowKey="id"
                    rows={PEOPLE}
                    sortable={{
                        activeSortKey: null,
                        activeSortDirection: null,
                        onSort: jest.fn(),
                        sortButtonAttributes: { 'aria-describedby': 'sort-help' },
                    }}
                    columns={[{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }]}
                />
            </>,
        );

        const nameSortButton = screen.getByRole('button', { name: 'Name' });

        expect(nameSortButton).toHaveAccessibleDescription('Only sorts this page. Sort ascending');
    });

    it('only types sort attributes that the table does not set itself', () => {
        const sortable = { activeSortKey: null, activeSortDirection: null, onSort: jest.fn() };
        const configs: TableSortConfig<Person>[] = [
            // @ts-expect-error: the table sorts on click
            { ...sortable, sortButtonAttributes: { onClick: jest.fn() } },
            // @ts-expect-error: the table disables the buttons while loading
            { ...sortable, sortButtonAttributes: () => ({ id: 'sort', disabled: true }) },
            // @ts-expect-error: the table keeps the focus on a disabled button
            { ...sortable, sortButtonAttributes: () => ({ focusableWhenDisabled: false }) },
            // @ts-expect-error: the button's text is the column's header
            { ...sortable, sortButtonAttributes: () => ({ children: 'Sort' }) },
            // @ts-expect-error: the options are the sortable columns
            { ...sortable, sortSelectAttributes: { options: [] } },
            // @ts-expect-error: the value is the active sort
            { ...sortable, sortSelectAttributes: { value: 'name-ascending' } },
            // @ts-expect-error: the table controls the value
            { ...sortable, sortSelectAttributes: { defaultValue: 'name-ascending' } },
            // @ts-expect-error: the table sorts when the value changes
            { ...sortable, sortSelectAttributes: { onValueChange: jest.fn() } },
            // @ts-expect-error: the table makes the Select read-only while loading
            { ...sortable, sortSelectAttributes: { readOnly: true } },
            // @ts-expect-error: a sort can't be cleared
            { ...sortable, sortSelectAttributes: { clearable: true } },
        ];

        expect(configs).toBeDefined();
    });

    it('only types attributes from a callback that the table does not set itself', () => {
        const rowCheckboxAttributes: TableSelectableConfig<Person>['rowCheckboxAttributes'][] = [
            // @ts-expect-error: selectedItems decides which rows are checked
            () => ({ id: 'select', checked: true }),
            // @ts-expect-error: disabledItems decides which rows are disabled
            () => ({ id: 'select', disabled: true }),
        ];
        // @ts-expect-error: the button opens the row on click
        const collapsibleButtonAttributes: TableCollapsibleRowConfig<Person>['buttonAttributes'] = () => ({
            id: 'open',
            onClick: jest.fn(),
        });
        // @ts-expect-error: the button decides whether the row is open
        const collapsibleRowAttributes: TableCollapsibleRowConfig<Person>['rowAttributes'] = () => ({
            id: 'more',
            hidden: true,
        });
        // @ts-expect-error: the label and the row name the link
        const linkAttributes: TableRowActionConfig<Person>['linkAttributes'] = () => ({
            href: '/',
            'aria-label': 'View',
        });
        // @ts-expect-error: the label and the row name the button
        const buttonAttributes: TableRowActionConfig<Person>['buttonAttributes'] = () => ({
            id: 'view',
            'aria-label': 'View',
        });

        expect(rowCheckboxAttributes).toBeDefined();
        expect(collapsibleButtonAttributes).toBeDefined();
        expect(collapsibleRowAttributes).toBeDefined();
        expect(linkAttributes).toBeDefined();
        expect(buttonAttributes).toBeDefined();
    });

    it('has no checkboxes without selectable', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const checkbox = screen.queryByRole('checkbox');

        expect(checkbox).not.toBeInTheDocument();
    });

    it('selects a row with the checkbox named by its rowName column', async () => {
        const user = userEvent.setup();
        const onSelect = jest.fn();

        render(
            <Table
                caption="People"
                rowKey="id"
                rowName="Name"
                rows={PEOPLE}
                selectable={{ referenceField: 'id', selectedItems: [], onSelect }}
                columns={[
                    { header: 'Name', renderer: ({ row }) => row.name },
                    { header: 'Age', renderer: ({ row }) => row.age },
                ]}
            />,
        );

        const johnCheckbox = screen.getByRole('checkbox', { name: 'Select John Smith' });

        await user.click(johnCheckbox);

        expect(onSelect).toHaveBeenCalledWith({ selectedItems: [2], changedItem: 2, checked: true });
    });

    it('names a checkbox by the whole row, without the omitFromRowName columns, when there is no rowName', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                selectable={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn() }}
                columns={[
                    { header: 'Name', renderer: ({ row }) => row.name },
                    { header: 'Age', renderer: ({ row }) => row.age },
                    {
                        header: 'Actions',
                        omitFromRowName: true,
                        renderer: () => <button type="button">Edit</button>,
                    },
                ]}
            />,
        );

        const janeRow = screen.getByRole('row', { name: 'Jane Doe 34' });
        const janeCheckbox = within(janeRow).getByRole('checkbox', { name: 'Select Jane Doe 34' });

        expect(janeCheckbox).toBeInTheDocument();
    });

    it('selects every row with the checkbox in the header', async () => {
        const user = userEvent.setup();
        const onSelectAll = jest.fn();

        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                selectable={{ referenceField: 'id', selectedItems: [1], onSelect: jest.fn(), onSelectAll }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const selectAllCheckbox = screen.getByRole('checkbox', { name: t('table.selectAll') });

        expect(selectAllCheckbox).toBePartiallyChecked();

        await user.click(selectAllCheckbox);

        expect(onSelectAll).toHaveBeenCalledWith({ selectedItems: [1, 2], changedItems: [2], checked: true });
    });

    it('spans the empty message over the checkbox column too', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={NOBODY}
                selectable={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn() }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const emptyCell = screen.getByRole('cell', { name: t('table.noResults') });

        expect(emptyCell).toHaveAttribute('colspan', '2');
    });

    it.each([undefined, { stackBelow: 'tablet' }] as const)(
        'gives every element its explicit role with stacked %o',
        stacked => {
            render(
                <Table
                    caption="People"
                    stacked={stacked}
                    rowKey="id"
                    rowName="Name"
                    rows={PEOPLE}
                    selectable={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn() }}
                    columns={[
                        { header: 'Name', renderer: ({ row }) => row.name },
                        { header: 'Age', renderer: ({ row }) => row.age },
                    ]}
                />,
            );

            const table = screen.getByRole('table');
            const rowGroups = screen.getAllByRole('rowgroup');
            const rows = screen.getAllByRole('row');
            const columnHeaders = screen.getAllByRole('columnheader');
            const rowHeaders = screen.getAllByRole('rowheader');
            const cells = screen.getAllByRole('cell');

            expect(table).toHaveAttribute('role', 'table');
            rowGroups.forEach(rowGroup => expect(rowGroup).toHaveAttribute('role', 'rowgroup'));
            rows.forEach(row => expect(row).toHaveAttribute('role', 'row'));
            columnHeaders.forEach(columnHeader => expect(columnHeader).toHaveAttribute('role', 'columnheader'));
            rowHeaders.forEach(rowHeader => expect(rowHeader).toHaveAttribute('role', 'rowheader'));
            cells.forEach(cell => expect(cell).toHaveAttribute('role', 'cell'));
        },
    );

    it('never stacks without stacked', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const wrapper = screen.getByRole('table').parentElement;

        expect(wrapper).not.toHaveAttribute('data-stack-below');
    });

    it.each(['phablet', 'tablet', 'laptop', 'desktop'] as const)('stacks below %s', stackBelow => {
        render(
            <Table
                caption="People"
                stacked={{ stackBelow }}
                rowKey="id"
                rows={PEOPLE}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const wrapper = screen.getByRole('table').parentElement;

        expect(wrapper).toHaveAttribute('data-stack-below', stackBelow);
    });

    it('has the checkbox and the collapsible row button beside the stacked data by default', () => {
        render(<StackedPeople stacked={{ stackBelow: 'tablet' }} />);

        const checkboxCell = screen.getByRole('cell', { name: 'Select Jane Doe' });
        const buttonCell = screen.getByRole('cell', { name: 'More info about Jane Doe' });

        expect(checkboxCell).not.toHaveClass(selectCellCss['on-own-line']);
        expect(buttonCell).not.toHaveClass(collapsibleButtonCellCss['on-own-line']);
    });

    it('only puts the stacked checkbox on its own line with checkboxOnOwnLine', () => {
        render(<StackedPeople stacked={{ stackBelow: 'tablet', checkboxOnOwnLine: true }} />);

        const checkboxCell = screen.getByRole('cell', { name: 'Select Jane Doe' });
        const buttonCell = screen.getByRole('cell', { name: 'More info about Jane Doe' });

        expect(checkboxCell).toHaveClass(selectCellCss['on-own-line']);
        expect(buttonCell).not.toHaveClass(collapsibleButtonCellCss['on-own-line']);
    });

    it('only puts the stacked collapsible row button on its own line with collapsibleButtonOnOwnLine', () => {
        render(<StackedPeople stacked={{ stackBelow: 'tablet', collapsibleButtonOnOwnLine: true }} />);

        const checkboxCell = screen.getByRole('cell', { name: 'Select Jane Doe' });
        const buttonCell = screen.getByRole('cell', { name: 'More info about Jane Doe' });

        expect(checkboxCell).not.toHaveClass(selectCellCss['on-own-line']);
        expect(buttonCell).toHaveClass(collapsibleButtonCellCss['on-own-line']);
    });

    it('puts both on their own line with checkboxOnOwnLine and collapsibleButtonOnOwnLine', () => {
        render(
            <StackedPeople
                stacked={{ stackBelow: 'tablet', checkboxOnOwnLine: true, collapsibleButtonOnOwnLine: true }}
            />,
        );

        const checkboxCell = screen.getByRole('cell', { name: 'Select Jane Doe' });
        const buttonCell = screen.getByRole('cell', { name: 'More info about Jane Doe' });

        expect(checkboxCell).toHaveClass(selectCellCss['on-own-line']);
        expect(buttonCell).toHaveClass(collapsibleButtonCellCss['on-own-line']);
    });

    it('has the row action beside the stacked data by default', () => {
        render(<StackedPeople stacked={{ stackBelow: 'tablet' }} />);

        const actionCell = screen.getByRole('cell', { name: 'View Jane Doe' });

        expect(actionCell).not.toHaveClass(rowActionCellCss['on-own-line']);
    });

    it('only puts the stacked row action on its own line with rowActionOnOwnLine', () => {
        render(<StackedPeople stacked={{ stackBelow: 'tablet', rowActionOnOwnLine: true }} />);

        const checkboxCell = screen.getByRole('cell', { name: 'Select Jane Doe' });
        const buttonCell = screen.getByRole('cell', { name: 'More info about Jane Doe' });
        const actionCell = screen.getByRole('cell', { name: 'View Jane Doe' });

        expect(checkboxCell).not.toHaveClass(selectCellCss['on-own-line']);
        expect(buttonCell).not.toHaveClass(collapsibleButtonCellCss['on-own-line']);
        expect(actionCell).toHaveClass(rowActionCellCss['on-own-line']);
    });

    it('makes the cells beside the data as many lines tall as there are columns', () => {
        render(
            <Table
                caption="People"
                stacked={{ stackBelow: 'tablet' }}
                rowKey="id"
                rows={PEOPLE}
                selectable={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn() }}
                columns={[
                    { header: 'Name', renderer: ({ row }) => row.name },
                    { header: 'Age', renderer: ({ row }) => row.age },
                ]}
            />,
        );

        const wrapper = screen.getByRole('table').parentElement;

        expect(wrapper).toHaveStyle('--stacked-line-count: 2');
    });

    it("keeps its own class next to headAttributes' className", () => {
        render(
            <Table
                caption="People"
                headAttributes={{ className: 'extra-head' }}
                rowKey="id"
                rows={PEOPLE}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const [head] = screen.getAllByRole('rowgroup');

        expect(head).toHaveClass(css.head, 'extra-head');
    });

    it('sorts by the option chosen in the stacked "Sort by" Select, which shows the active sort', async () => {
        const user = userEvent.setup();
        const onSort = jest.fn();

        render(
            <Table
                caption="People"
                stacked={{ stackBelow: 'tablet' }}
                rowKey="id"
                rows={PEOPLE}
                sortable={{ activeSortKey: 'name', activeSortDirection: 'ascending', onSort }}
                columns={[
                    { header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name },
                    { header: 'Age', sortableKey: 'age', renderer: ({ row }) => row.age },
                ]}
            />,
        );

        const sortSelect = screen.getByRole('combobox', { name: t('table.sortBy') });

        expect(sortSelect).toHaveTextContent('Name (ascending)');

        await user.click(sortSelect);

        const ageDescendingOption = await screen.findByRole('option', { name: 'Age (descending)' });

        await user.click(ageDescendingOption);

        expect(onSort).toHaveBeenCalledWith({ sortKey: 'age', direction: 'descending' });
    });

    it('replaces the texts of the stacked "Sort by" Select with sortSelectLabel and sortLabels', () => {
        render(
            <Table
                caption="People"
                stacked={{ stackBelow: 'tablet' }}
                rowKey="id"
                rows={PEOPLE}
                sortable={{
                    activeSortKey: 'age',
                    activeSortDirection: 'descending',
                    onSort: jest.fn(),
                    sortSelectLabel: 'Order by',
                }}
                columns={[
                    { header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name },
                    {
                        header: 'Age',
                        sortableKey: 'age',
                        sortLabels: { ascending: 'youngest first', descending: 'oldest first' },
                        renderer: ({ row }) => row.age,
                    },
                ]}
            />,
        );

        const sortSelect = screen.getByRole('combobox', { name: 'Order by' });

        expect(sortSelect).toHaveTextContent('Age (oldest first)');
    });

    it('selects every row with the stacked "Select all" checkbox', async () => {
        const user = userEvent.setup();
        const onSelectAll = jest.fn();

        render(
            <Table
                caption="People"
                stacked={{ stackBelow: 'tablet' }}
                rowKey="id"
                rows={PEOPLE}
                selectable={{ referenceField: 'id', selectedItems: [1], onSelect: jest.fn(), onSelectAll }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const [stackedCheckbox, headerCheckbox] = screen.getAllByRole('checkbox', {
            name: t('table.selectAll'),
        });

        expect(stackedCheckbox).toBePartiallyChecked();
        expect(headerCheckbox).toBePartiallyChecked();

        await user.click(stackedCheckbox);

        expect(onSelectAll).toHaveBeenCalledWith({ selectedItems: [1, 2], changedItems: [2], checked: true });
    });

    it.each([
        { type: 'a string', selectAllLabel: 'Invite everyone' },
        { type: 'an element', selectAllLabel: <strong>Invite everyone</strong> },
        { type: 'a callback', selectAllLabel: () => 'Invite everyone' },
    ])('names both "Select all" checkboxes by selectAllLabel as $type', ({ selectAllLabel }) => {
        render(
            <Table
                caption="People"
                stacked={{ stackBelow: 'tablet' }}
                rowKey="id"
                rows={PEOPLE}
                selectable={{
                    referenceField: 'id',
                    selectedItems: [],
                    onSelect: jest.fn(),
                    onSelectAll: jest.fn(),
                    selectAllLabel,
                }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const selectAllCheckboxes = screen.getAllByRole('checkbox', { name: 'Invite everyone' });

        expect(selectAllCheckboxes).toHaveLength(2);
    });

    it.each([
        { selectAllPosition: undefined, atTop: true, atBottom: false },
        { selectAllPosition: 'top', atTop: true, atBottom: false },
        { selectAllPosition: 'bottom', atTop: false, atBottom: true },
        { selectAllPosition: 'both', atTop: true, atBottom: true },
    ] as const)(
        'has a "Select all" checkbox at the top: $atTop, at the bottom: $atBottom, with selectAllPosition $selectAllPosition',
        ({ selectAllPosition, atTop, atBottom }) => {
            render(<PeopleWithSelectAllPosition selectAllPosition={selectAllPosition} />);

            const topCheckboxes = screen.queryAllByRole('checkbox', { name: 'Select all at the top' });
            const bottomCheckboxes = screen.queryAllByRole('checkbox', { name: 'Select all at the bottom' });

            expect(topCheckboxes).toHaveLength(atTop ? 1 : 0);
            expect(bottomCheckboxes).toHaveLength(atBottom ? 1 : 0);
        },
    );

    it.each([
        { selectAllPosition: 'top', topCount: 2, bottomCount: 0 },
        { selectAllPosition: 'bottom', topCount: 0, bottomCount: 1 },
        { selectAllPosition: 'both', topCount: 2, bottomCount: 1 },
    ] as const)(
        'has $topCount "Select all" checkboxes at the top and $bottomCount at the bottom of a stacked table with $selectAllPosition',
        ({ selectAllPosition, topCount, bottomCount }) => {
            render(
                <PeopleWithSelectAllPosition
                    selectAllPosition={selectAllPosition}
                    stacked={{ stackBelow: 'tablet' }}
                />,
            );

            const topCheckboxes = screen.queryAllByRole('checkbox', { name: 'Select all at the top' });
            const bottomCheckboxes = screen.queryAllByRole('checkbox', { name: 'Select all at the bottom' });

            expect(topCheckboxes).toHaveLength(topCount);
            expect(bottomCheckboxes).toHaveLength(bottomCount);
        },
    );

    it.each([{ hideSelectAll: true }, { hideControls: true }])(
        'keeps the "Select all" checkbox at the bottom with %o',
        hidden => {
            render(
                <PeopleWithSelectAllPosition
                    selectAllPosition="bottom"
                    stacked={{ stackBelow: 'tablet', ...hidden }}
                />,
            );

            const bottomCheckbox = screen.getByRole('checkbox', { name: 'Select all at the bottom' });

            expect(bottomCheckbox).toBeInTheDocument();
        },
    );

    it('puts the "Select all" checkbox at the bottom in the first footer row, above the footer of the page', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                selectable={{
                    referenceField: 'id',
                    selectedItems: [],
                    onSelect: jest.fn(),
                    onSelectAll: jest.fn(),
                    selectAllPosition: 'bottom',
                }}
                footer={{ rows: [{ cells: [{ renderer: 'Total' }] }] }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const [selectAllRow, totalRow] = screen.getAllByRole('row').slice(-2);
        const checkbox = within(selectAllRow).getByRole('checkbox');
        const cell = within(selectAllRow).getByRole('cell');

        expect(checkbox).toBeInTheDocument();
        expect(cell).toHaveAttribute('colspan', '2');
        expect(totalRow).toHaveTextContent('Total');
    });

    it('passes footerAttributes without rows to the footer with the "Select all" checkbox', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                selectable={{
                    referenceField: 'id',
                    selectedItems: [],
                    onSelect: jest.fn(),
                    onSelectAll: jest.fn(),
                    selectAllPosition: 'bottom',
                }}
                footer={{ footerAttributes: { className: 'custom' } }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const footer = screen.getAllByRole('rowgroup').at(-1);

        expect(footer).toHaveClass('custom');
    });

    it('has no footer with only footerAttributes', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                footer={{ footerAttributes: { className: 'custom' } }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const headerAndBody = screen.getAllByRole('rowgroup');

        expect(headerAndBody).toHaveLength(2);
    });

    it('has no footer with selectAllPosition "bottom" when no row can be selected', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                selectable={{
                    referenceField: 'id',
                    selectedItems: [],
                    onSelect: jest.fn(),
                    onSelectAll: jest.fn(),
                    selectAllPosition: 'bottom',
                    disabledItems: PEOPLE.map(({ id }) => id),
                }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const headerAndBody = screen.getAllByRole('rowgroup');

        expect(headerAndBody).toHaveLength(2);
    });

    it('updates the "Select all" checkbox at the top when the one at the bottom is used', async () => {
        const user = userEvent.setup();
        render(<PeopleWithSelectAllPosition selectAllPosition="both" />);

        const topCheckbox = screen.getByRole('checkbox', { name: 'Select all at the top' });
        const bottomCheckbox = screen.getByRole('checkbox', { name: 'Select all at the bottom' });

        await user.click(bottomCheckbox);

        expect(topCheckbox).toBeChecked();
        expect(bottomCheckbox).toBeChecked();
    });

    it.each([{ loading: true }, { error: true }])('disables the "Select all" checkbox at the bottom with %o', state => {
        render(<PeopleWithSelectAllPosition selectAllPosition="bottom" {...state} />);

        const bottomCheckbox = screen.getByRole('checkbox', { name: 'Select all at the bottom' });

        expect(bottomCheckbox).toHaveAttribute('data-disabled');
    });

    it('counts disabled rows and selected items from another page in the selectedCount of selectAllLabel', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                selectable={{
                    referenceField: 'id',
                    selectedItems: [1, 2, 99],
                    disabledItems: [2],
                    onSelect: jest.fn(),
                    onSelectAll: jest.fn(),
                    selectAllLabel: ({ selectedCount }) => `${selectedCount} selected`,
                }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const selectAllCheckbox = screen.getByRole('checkbox', { name: '3 selected' });

        expect(selectAllCheckbox).toBeInTheDocument();
    });

    it('updates the text of selectAllLabel when the selection changes', async () => {
        const user = userEvent.setup();

        render(<PeopleWithSelectedCount />);

        const selectAllCheckbox = screen.getByRole('checkbox', { name: '0 selected' });
        const janeCheckbox = screen.getByRole('checkbox', { name: `${t('table.select')} Jane Doe` });

        await user.click(janeCheckbox);

        expect(selectAllCheckbox).toHaveAccessibleName('1 selected');
    });

    it('announces the number of selected items in a visually hidden status, with disabled rows and other pages', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                selectable={{
                    referenceField: 'id',
                    selectedItems: [1, 2, 99],
                    disabledItems: [2],
                    onSelect: jest.fn(),
                }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const status = screen.getByRole('status');

        expect(status).toHaveTextContent(t('table.selectedCount', { count: 3 }));
        expect(status).toHaveClass('sr-only');
    });

    it('updates the announced count when a row or "Select all" changes the selection', async () => {
        const user = userEvent.setup();

        render(<PeopleWithSelectedCount />);

        const status = screen.getByRole('status');
        const janeCheckbox = screen.getByRole('checkbox', { name: `${t('table.select')} Jane Doe` });
        const selectAllCheckbox = screen.getByRole('checkbox', { name: '0 selected' });

        expect(status).toHaveTextContent(t('table.selectedCount', { count: 0 }));

        await user.click(janeCheckbox);

        expect(status).toHaveTextContent(t('table.selectedCount', { count: 1 }));

        await user.click(selectAllCheckbox);

        expect(status).toHaveTextContent(t('table.selectedCount', { count: 2 }));
    });

    it('announces selectedCountLabel as a string', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                selectable={{
                    referenceField: 'id',
                    selectedItems: [1],
                    onSelect: jest.fn(),
                    selectedCountLabel: 'Selection changed',
                }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const status = screen.getByRole('status');

        expect(status).toHaveTextContent('Selection changed');
    });

    it('updates the text of selectedCountLabel as a callback when the selection changes', async () => {
        const user = userEvent.setup();

        render(
            <PeopleWithSelectedCount selectedCountLabel={({ selectedCount }) => `${selectedCount} people chosen`} />,
        );

        const status = screen.getByRole('status');
        const janeCheckbox = screen.getByRole('checkbox', { name: `${t('table.select')} Jane Doe` });

        expect(status).toHaveTextContent('0 people chosen');

        await user.click(janeCheckbox);

        expect(status).toHaveTextContent('1 people chosen');
    });

    it('announces no count with announceSelectedCount false', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                selectable={{
                    referenceField: 'id',
                    selectedItems: [1],
                    onSelect: jest.fn(),
                    announceSelectedCount: false,
                }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const status = screen.queryByRole('status');

        expect(status).not.toBeInTheDocument();
    });

    it('announces no count without selectable', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const status = screen.queryByRole('status');

        expect(status).not.toBeInTheDocument();
    });

    it('has no "Sort by" Select and one "Select all" checkbox without stacked', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                sortable={{ activeSortKey: 'name', activeSortDirection: 'ascending', onSort: jest.fn() }}
                selectable={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn(), onSelectAll: jest.fn() }}
                columns={[{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }]}
            />,
        );

        const sortSelect = screen.queryByRole('combobox');
        const selectAllCheckboxes = screen.getAllByRole('checkbox', { name: t('table.selectAll') });

        expect(sortSelect).not.toBeInTheDocument();
        expect(selectAllCheckboxes).toHaveLength(1);
    });

    it('only leaves out the stacked "Sort by" Select with hideSortSelect', () => {
        render(
            <Table
                caption="People"
                stacked={{ stackBelow: 'tablet', hideSortSelect: true }}
                rowKey="id"
                rows={PEOPLE}
                sortable={{ activeSortKey: 'name', activeSortDirection: 'ascending', onSort: jest.fn() }}
                selectable={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn(), onSelectAll: jest.fn() }}
                columns={[{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }]}
            />,
        );

        const sortSelect = screen.queryByRole('combobox');
        const sortButton = screen.getByRole('button', { name: 'Name' });
        const selectAllCheckboxes = screen.getAllByRole('checkbox', { name: t('table.selectAll') });

        expect(sortSelect).not.toBeInTheDocument();
        expect(sortButton).toBeInTheDocument();
        expect(selectAllCheckboxes).toHaveLength(2);
    });

    it('leaves out every stacked control with hideControls', () => {
        render(
            <Table
                caption="People"
                stacked={{ stackBelow: 'tablet', hideControls: true }}
                rowKey="id"
                rows={PEOPLE}
                sortable={{ activeSortKey: 'name', activeSortDirection: 'ascending', onSort: jest.fn() }}
                selectable={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn(), onSelectAll: jest.fn() }}
                columns={[{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }]}
            />,
        );

        const sortSelect = screen.queryByRole('combobox');
        const sortButton = screen.getByRole('button', { name: 'Name' });
        const selectAllCheckboxes = screen.getAllByRole('checkbox', { name: t('table.selectAll') });

        expect(sortSelect).not.toBeInTheDocument();
        expect(sortButton).toBeInTheDocument();
        expect(selectAllCheckboxes).toHaveLength(1);
    });

    it('only leaves out the stacked "Select all" checkbox with hideSelectAll', () => {
        render(
            <Table
                caption="People"
                stacked={{ stackBelow: 'tablet', hideSelectAll: true }}
                rowKey="id"
                rows={PEOPLE}
                sortable={{ activeSortKey: 'name', activeSortDirection: 'ascending', onSort: jest.fn() }}
                selectable={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn(), onSelectAll: jest.fn() }}
                columns={[{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }]}
            />,
        );

        const sortSelect = screen.getByRole('combobox');
        const header = screen.getByRole('columnheader', { name: t('table.select') });
        const headerCheckbox = within(header).getByRole('checkbox');
        const selectAllCheckboxes = screen.getAllByRole('checkbox', { name: t('table.selectAll') });

        expect(sortSelect).toBeInTheDocument();
        expect(headerCheckbox).toBeInTheDocument();
        expect(selectAllCheckboxes).toHaveLength(1);
    });

    it('shows one loading row instead of the rows and is busy while loading', () => {
        render(
            <Table
                caption="People"
                loading
                rowKey="id"
                rows={PEOPLE}
                selectable={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn() }}
                columns={[
                    { header: 'Name', renderer: ({ row }) => row.name },
                    { header: 'Age', renderer: ({ row }) => row.age },
                ]}
            />,
        );

        const table = screen.getByRole('table');
        const loadingCell = screen.getByRole('cell', { name: t('table.loading') });
        const janeRow = screen.queryByRole('row', { name: 'Jane Doe 34' });

        expect(table).toHaveAttribute('aria-busy', 'true');
        expect(loadingCell).toHaveAttribute('colspan', '3');
        expect(janeRow).not.toBeInTheDocument();
    });

    it('is not busy and has no loading row without loading', () => {
        render(
            <Table
                caption="People"
                loading={false}
                rowKey="id"
                rows={PEOPLE}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const table = screen.getByRole('table');
        const loadingMessage = screen.queryByText(t('table.loading'));

        expect(table).not.toHaveAttribute('aria-busy');
        expect(loadingMessage).not.toBeInTheDocument();
    });

    it('replaces the animation and its message with loadingRender', () => {
        render(
            <Table
                caption="People"
                loading
                loadingRender="Fetching people"
                rowKey="id"
                rows={PEOPLE}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const loadingCell = screen.getByRole('cell', { name: 'Fetching people' });
        const loadingMessage = screen.queryByText(t('table.loading'));

        expect(loadingCell).toBeInTheDocument();
        expect(loadingMessage).not.toBeInTheDocument();
    });

    it('shows the loading row, not noDataRender, while loading without rows', () => {
        render(
            <Table
                caption="People"
                loading
                noDataRender="Nobody here yet"
                rowKey="id"
                rows={NOBODY}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const loadingMessage = screen.getByText(t('table.loading'));
        const emptyMessage = screen.queryByText('Nobody here yet');

        expect(loadingMessage).toBeInTheDocument();
        expect(emptyMessage).not.toBeInTheDocument();
    });

    it('turns sorting off while loading, keeps focus on the clicked header, and sorts again afterwards', async () => {
        const user = userEvent.setup();
        const onSort = jest.fn();
        const columns: TableColumn<Person, 'name'>[] = [
            { header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name },
        ];
        const sortable: TableSortConfig<Person, 'name'> = { activeSortKey: null, activeSortDirection: null, onSort };

        const { rerender } = render(
            <Table caption="People" rowKey="id" rows={PEOPLE} sortable={sortable} columns={columns} />,
        );

        const sortButton = screen.getByRole('button', { name: 'Name' });

        await user.click(sortButton);

        rerender(<Table caption="People" loading rowKey="id" rows={PEOPLE} sortable={sortable} columns={columns} />);

        await user.click(sortButton);

        expect(sortButton).toHaveFocus();
        expect(sortButton).toHaveAttribute('aria-disabled', 'true');
        expect(onSort).toHaveBeenCalledTimes(1);

        rerender(<Table caption="People" rowKey="id" rows={PEOPLE} sortable={sortable} columns={columns} />);

        await user.click(sortButton);

        expect(sortButton).not.toHaveAttribute('aria-disabled', 'true');
        expect(onSort).toHaveBeenCalledTimes(2);
    });

    it('turns the stacked "Sort by" Select and both "Select all" checkboxes off while loading', async () => {
        const user = userEvent.setup();

        render(
            <Table
                caption="People"
                loading
                stacked={{ stackBelow: 'tablet' }}
                rowKey="id"
                rows={PEOPLE}
                sortable={{ activeSortKey: 'name', activeSortDirection: 'ascending', onSort: jest.fn() }}
                selectable={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn(), onSelectAll: jest.fn() }}
                columns={[{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }]}
            />,
        );

        const sortSelect = screen.getByRole('combobox');
        const selectAllCheckboxes = screen.getAllByRole('checkbox');

        await user.click(sortSelect);

        const listbox = screen.queryByRole('listbox');

        expect(listbox).not.toBeInTheDocument();
        expect(sortSelect).toHaveFocus();
        expect(selectAllCheckboxes).toHaveLength(2);
        selectAllCheckboxes.forEach(checkbox => expect(checkbox).toHaveAttribute('data-disabled'));
    });

    it('shows one row with an error message instead of the rows with error', () => {
        render(
            <Table
                caption="People"
                error
                rowKey="id"
                rows={PEOPLE}
                columns={[
                    { header: 'Name', renderer: ({ row }) => row.name },
                    { header: 'Age', renderer: ({ row }) => row.age },
                ]}
            />,
        );

        const alert = screen.getByRole('alert');
        const errorCell = screen.getByRole('cell');
        const janeRow = screen.queryByRole('row', { name: 'Jane Doe 34' });

        expect(alert).toHaveTextContent(t('table.error'));
        expect(errorCell).toHaveAttribute('colspan', '2');
        expect(janeRow).not.toBeInTheDocument();
    });

    it('replaces the error message with errorRender', () => {
        render(
            <Table
                caption="People"
                error
                errorRender={<button type="button">Try again</button>}
                rowKey="id"
                rows={PEOPLE}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const retryButton = screen.getByRole('button', { name: 'Try again' });
        const alert = screen.queryByRole('alert');

        expect(retryButton).toBeInTheDocument();
        expect(alert).not.toBeInTheDocument();
    });

    it.each([
        { layout: 'normal', stacked: undefined },
        { layout: 'stacked', stacked: { stackBelow: 'tablet' } as const },
    ])('moves the focus to the $layout table when its focused "Try again" button is replaced', async ({ stacked }) => {
        const user = userEvent.setup();
        render(<RetryPeople stacked={stacked} />);

        const table = screen.getByRole('table', { name: 'People' });
        const retryButton = screen.getByRole('button', { name: 'Try again' });

        await user.tab();
        await user.keyboard('{Enter}');

        expect(retryButton).not.toBeInTheDocument();
        expect(table).toHaveFocus();
    });

    it('moves the focus to the table when a focused control in loadingRender is replaced', async () => {
        const user = userEvent.setup();
        const columns: TableColumn<Person>[] = [{ header: 'Name', renderer: ({ row }) => row.name }];
        const { rerender } = render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                loading
                loadingRender={<button type="button">Cancel</button>}
                columns={columns}
            />,
        );

        const table = screen.getByRole('table', { name: 'People' });
        const cancelButton = screen.getByRole('button', { name: 'Cancel' });

        await user.tab();

        expect(cancelButton).toHaveFocus();

        rerender(<Table caption="People" rowKey="id" rows={PEOPLE} columns={columns} />);

        expect(table).toHaveFocus();
    });

    it('moves the focus to the table when a focused control in noDataRender is replaced', async () => {
        const user = userEvent.setup();
        const columns: TableColumn<Person>[] = [{ header: 'Name', renderer: ({ row }) => row.name }];
        const { rerender } = render(
            <Table
                caption="People"
                rowKey="id"
                rows={NOBODY}
                noDataRender={<button type="button">Clear filters</button>}
                columns={columns}
            />,
        );

        const table = screen.getByRole('table', { name: 'People' });
        const clearButton = screen.getByRole('button', { name: 'Clear filters' });

        await user.tab();

        expect(clearButton).toHaveFocus();

        rerender(<Table caption="People" rowKey="id" rows={PEOPLE} columns={columns} />);

        expect(table).toHaveFocus();
    });

    it('leaves the focus on a sort button when the error is replaced', async () => {
        const user = userEvent.setup();
        const columns: TableColumn<Person, 'name'>[] = [
            { header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name },
        ];
        const sortable: TableSortConfig<Person, 'name'> = {
            activeSortKey: 'name',
            activeSortDirection: 'ascending',
            onSort: jest.fn(),
        };
        const { rerender } = render(
            <Table caption="People" rowKey="id" rows={PEOPLE} error sortable={sortable} columns={columns} />,
        );

        const sortButton = screen.getByRole('button', { name: /Name/ });

        await user.tab();
        rerender(<Table caption="People" rowKey="id" rows={PEOPLE} sortable={sortable} columns={columns} />);

        expect(sortButton).toHaveFocus();
    });

    it('is not a tab stop', async () => {
        const user = userEvent.setup();
        render(<RetryPeople />);

        const retryButton = screen.getByRole('button', { name: 'Try again' });

        await user.tab();

        expect(retryButton).toHaveFocus();
    });

    it('shows the error, not noDataRender, with error and no rows', () => {
        render(
            <Table
                caption="People"
                error
                noDataRender="Nobody here yet"
                rowKey="id"
                rows={NOBODY}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const alert = screen.getByRole('alert');
        const emptyMessage = screen.queryByText('Nobody here yet');

        expect(alert).toBeInTheDocument();
        expect(emptyMessage).not.toBeInTheDocument();
    });

    it('shows the loading row, not the error, while loading again after an error', () => {
        render(
            <Table
                caption="People"
                loading
                error
                rowKey="id"
                rows={PEOPLE}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const loadingMessage = screen.getByText(t('table.loading'));
        const alert = screen.queryByRole('alert');

        expect(loadingMessage).toBeInTheDocument();
        expect(alert).not.toBeInTheDocument();
    });

    it('can still be sorted with error, but "Select all" is off', async () => {
        const user = userEvent.setup();
        const onSort = jest.fn();

        render(
            <Table
                caption="People"
                error
                rowKey="id"
                rows={PEOPLE}
                sortable={{ activeSortKey: null, activeSortDirection: null, onSort }}
                selectable={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn(), onSelectAll: jest.fn() }}
                columns={[{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }]}
            />,
        );

        const sortButton = screen.getByRole('button');
        const selectAllCheckbox = screen.getByRole('checkbox');

        await user.click(sortButton);

        expect(onSort).toHaveBeenCalledTimes(1);
        expect(selectAllCheckbox).toHaveAttribute('data-disabled');
    });

    it('opens the row below with the button, and closes it again', async () => {
        const user = userEvent.setup();

        render(
            <Table
                caption="People"
                rowKey="id"
                rowName="Name"
                rows={PEOPLE}
                collapsibleRow={{ renderer: ({ row }) => `${row.name} likes tea.` }}
                columns={[
                    { header: 'Name', renderer: ({ row }) => row.name },
                    { header: 'Age', renderer: ({ row }) => row.age },
                ]}
            />,
        );

        const button = screen.getByRole('button', { name: 'More info about Jane Doe' });
        const content = screen.getByText('Jane Doe likes tea.');

        expect(button).toHaveAttribute('aria-expanded', 'false');
        expect(content).not.toBeVisible();

        await user.click(button);

        const openRow = screen.getByRole('row', { name: 'Jane Doe likes tea.' });
        const contentCell = screen.getByRole('cell', { name: 'Jane Doe likes tea.' });

        expect(button).toHaveAttribute('aria-expanded', 'true');
        expect(button).toHaveAttribute('aria-controls', openRow.id);
        expect(button).toHaveFocus();
        expect(contentCell).toHaveAttribute('colspan', '3');

        await user.click(button);

        expect(button).toHaveAttribute('aria-expanded', 'false');
        expect(content).not.toBeVisible();
    });

    it('closes the open row when another one opens', async () => {
        const user = userEvent.setup();

        render(
            <Table
                caption="People"
                rowKey="id"
                rowName="Name"
                rows={PEOPLE}
                collapsibleRow={{ renderer: ({ row }) => `${row.name} likes tea.` }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const janeButton = screen.getByRole('button', { name: 'More info about Jane Doe' });
        const johnButton = screen.getByRole('button', { name: 'More info about John Smith' });

        await user.click(janeButton);
        await user.click(johnButton);

        expect(janeButton).toHaveAttribute('aria-expanded', 'false');
        expect(johnButton).toHaveAttribute('aria-expanded', 'true');
    });

    it('keeps the other rows open with multiple, and only closes the clicked one', async () => {
        const user = userEvent.setup();

        render(
            <Table
                caption="People"
                rowKey="id"
                rowName="Name"
                rows={PEOPLE}
                collapsibleRow={{ renderer: ({ row }) => `${row.name} likes tea.`, multiple: true }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const janeButton = screen.getByRole('button', { name: 'More info about Jane Doe' });
        const johnButton = screen.getByRole('button', { name: 'More info about John Smith' });

        await user.click(janeButton);
        await user.click(johnButton);

        expect(janeButton).toHaveAttribute('aria-expanded', 'true');
        expect(johnButton).toHaveAttribute('aria-expanded', 'true');

        await user.click(janeButton);

        expect(janeButton).toHaveAttribute('aria-expanded', 'false');
        expect(johnButton).toHaveAttribute('aria-expanded', 'true');
    });

    it('keeps a row open when the rows are sorted, also after loading', async () => {
        const user = userEvent.setup();

        type PeopleProps = { rows: Person[]; loading?: boolean };

        function People(props: Readonly<PeopleProps>) {
            const { rows, loading } = props;

            return (
                <Table
                    caption="People"
                    rowKey="id"
                    rowName="Name"
                    rows={rows}
                    loading={loading}
                    collapsibleRow={{ renderer: ({ row }) => `${row.name} likes tea.` }}
                    columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
                />
            );
        }

        const { rerender } = render(<People rows={PEOPLE} />);

        const button = screen.getByRole('button', { name: 'More info about Jane Doe' });
        await user.click(button);

        rerender(<People rows={PEOPLE} loading />);
        rerender(<People rows={PEOPLE.toReversed()} />);

        const janeContent = screen.getByText('Jane Doe likes tea.');
        const johnContent = screen.getByText('John Smith likes tea.');

        expect(janeContent).toBeVisible();
        expect(johnContent).not.toBeVisible();
    });

    it('names the column of the buttons for screen readers only', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rowName="Name"
                rows={PEOPLE}
                collapsibleRow={{ renderer: ({ row }) => `${row.name} likes tea.` }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const buttonHeader = screen.getByRole('columnheader', { name: 'More info' });
        const buttonHeaderText = within(buttonHeader).getByText('More info');

        expect(buttonHeaderText).toHaveClass('sr-only');
    });

    it('spans the empty message over the column of the buttons too', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={NOBODY}
                collapsibleRow={{ renderer: ({ row }) => row.name }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const emptyCell = screen.getByRole('cell', { name: t('table.noResults') });

        expect(emptyCell).toHaveAttribute('colspan', '2');
    });

    it("points the button at the row it opens when collapsibleRow's rowAttributes give that row an id", () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rowName="Name"
                rows={PEOPLE}
                collapsibleRow={{
                    renderer: ({ row }) => `${row.name} likes tea.`,
                    rowAttributes: ({ row }) => ({ id: `content-${row.id}` }),
                }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const button = screen.getByRole('button', { name: 'More info about Jane Doe' });
        const janeContent = screen.getByText('Jane Doe likes tea.');

        expect(button).toHaveAttribute('aria-controls', 'content-1');
        expect(janeContent.parentElement).toHaveAttribute('id', 'content-1');
    });

    it("replaces the name of the buttons' column with header", () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                collapsibleRow={{ renderer: ({ row }) => row.name, header: 'Contact details' }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const buttonHeader = screen.getByRole('columnheader', { name: 'Contact details' });

        expect(buttonHeader).toBeInTheDocument();
    });

    it('calls onToggle with the clicked row and whether it opened', async () => {
        const user = userEvent.setup();
        const onToggle = jest.fn();

        render(
            <Table
                caption="People"
                rowKey="id"
                rowName="Name"
                rows={PEOPLE}
                collapsibleRow={{ renderer: ({ row }) => row.name, onToggle }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const janeButton = screen.getByRole('button', { name: 'More info about Jane Doe' });
        const johnButton = screen.getByRole('button', { name: 'More info about John Smith' });

        await user.click(janeButton);
        expect(onToggle).toHaveBeenLastCalledWith({ row: PEOPLE[0], rowIndex: 0, open: true });

        await user.click(johnButton);
        expect(onToggle).toHaveBeenLastCalledWith({ row: PEOPLE[1], rowIndex: 1, open: true });

        await user.click(johnButton);
        expect(onToggle).toHaveBeenLastCalledWith({ row: PEOPLE[1], rowIndex: 1, open: false });
        expect(onToggle).toHaveBeenCalledTimes(3);
    });

    it('opens the closed row where the page search finds text, and closes the previous one', () => {
        const onToggle = jest.fn();

        render(
            <Table
                caption="People"
                rowKey="id"
                rowName="Name"
                rows={PEOPLE}
                collapsibleRow={{ renderer: ({ row }) => `${row.name} likes tea.`, hiddenUntilFound: true, onToggle }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const janeButton = screen.getByRole('button', { name: 'More info about Jane Doe' });
        const johnButton = screen.getByRole('button', { name: 'More info about John Smith' });
        const janeContent = screen.getByText('Jane Doe likes tea.');
        const johnContent = screen.getByText('John Smith likes tea.');

        expect(janeContent).toHaveAttribute('hidden', 'until-found');
        expect(johnContent).toHaveAttribute('hidden', 'until-found');

        findInPage(janeContent);

        expect(janeButton).toHaveAttribute('aria-expanded', 'true');
        expect(janeContent).toBeVisible();
        expect(onToggle).toHaveBeenLastCalledWith({ row: PEOPLE[0], rowIndex: 0, open: true });

        findInPage(johnContent);

        expect(janeButton).toHaveAttribute('aria-expanded', 'false');
        expect(janeContent).toHaveAttribute('hidden', 'until-found');
        expect(johnButton).toHaveAttribute('aria-expanded', 'true');
        expect(johnContent).toBeVisible();
        expect(onToggle).toHaveBeenLastCalledWith({ row: PEOPLE[1], rowIndex: 1, open: true });
        expect(onToggle).toHaveBeenCalledTimes(2);
    });

    it('keeps a row open when the page search finds text in a hidden part of its content', () => {
        const onToggle = jest.fn();

        render(
            <Table
                caption="People"
                rowKey="id"
                rowName="Name"
                rows={[PEOPLE[0]]}
                collapsibleRow={{ renderer: () => <p>Likes tea.</p>, hiddenUntilFound: true, onToggle }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const button = screen.getByRole('button', { name: 'More info about Jane Doe' });
        const hiddenPart = screen.getByText('Likes tea.');

        findInPage(hiddenPart);
        findInPage(hiddenPart);

        expect(button).toHaveAttribute('aria-expanded', 'true');
        expect(onToggle).toHaveBeenCalledTimes(1);
    });

    it('leaves a closed row out for screen readers with hiddenUntilFound', async () => {
        const user = userEvent.setup();

        render(
            <Table
                caption="People"
                rowKey="id"
                rows={[PEOPLE[0]]}
                collapsibleRow={{ renderer: 'Likes tea.', hiddenUntilFound: true }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const closedRow = screen.queryByRole('row', { name: 'Likes tea.' });
        const rows = screen.getAllByRole('row');
        const button = screen.getByRole('button');

        expect(closedRow).not.toBeInTheDocument();
        expect(rows).toHaveLength(2);

        await user.click(button);

        const openRow = screen.getByRole('row', { name: 'Likes tea.' });

        expect(openRow).toBeVisible();
    });

    it('only types hiddenUntilFound without unwrap', () => {
        const configs: TableCollapsibleRowConfig<Person>[] = [
            { renderer: 'Likes tea.', hiddenUntilFound: true },
            { renderer: 'Likes tea.', hiddenUntilFound: true, unwrap: false },
            // @ts-expect-error: unwrapped content has no element of the table's to hide until it's found
            { renderer: <td>Likes tea.</td>, hiddenUntilFound: true, unwrap: true },
        ];

        expect(configs).toBeDefined();
    });

    it('builds the attributes of the row that opens from the row', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={[PEOPLE[0]]}
                collapsibleRow={{
                    renderer: () => 'Likes tea.',
                    rowAttributes: ({ rowIndex }) => ({
                        'aria-describedby': `help-${rowIndex}`,
                        className: ({ row }) => `person-${row.id}`,
                    }),
                }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const collapsibleRow = screen.getByText('Likes tea.').closest('tr');

        expect(collapsibleRow).toHaveAttribute('aria-describedby', 'help-0');
        expect(collapsibleRow).toHaveClass(`person-${PEOPLE[0].id}`);
    });

    it('ends each row with a link named after the row, its only extra tab stop', async () => {
        const user = userEvent.setup();

        render(
            <Table
                caption="People"
                rowKey="id"
                rowName="Name"
                rows={PEOPLE}
                rowAction={{ linkAttributes: ({ row }) => ({ href: `/people/${row.id}` as Route }) }}
                columns={[
                    { header: 'Name', renderer: ({ row }) => row.name },
                    { header: 'Age', renderer: ({ row }) => row.age },
                ]}
            />,
        );

        const janeLink = screen.getByRole('link', { name: 'View Jane Doe' });
        const johnLink = screen.getByRole('link', { name: 'View John Smith' });

        expect(janeLink).toHaveAttribute('href', '/people/1');
        expect(johnLink).toHaveAttribute('href', '/people/2');

        await user.tab();
        expect(janeLink).toHaveFocus();

        await user.tab();
        expect(johnLink).toHaveFocus();

        await user.tab();
        expect(document.body).toHaveFocus();
    });

    it('names the column of the links for screen readers only', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                rowAction={{ linkAttributes: { href: '/' }, header: 'Profile' }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const headers = screen.getAllByRole('columnheader');
        const linkHeaderText = screen.getByText('Profile');

        expect(headers).toHaveLength(2);
        expect(headers[1]).toContainElement(linkHeaderText);
        expect(linkHeaderText).toHaveClass('sr-only');
    });

    it('spans the empty message over the column of the links too', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={NOBODY}
                rowAction={{ linkAttributes: { href: '/' } }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const emptyCell = screen.getByRole('cell', { name: 'No results.' });

        expect(emptyCell).toHaveAttribute('colspan', '2');
    });

    it('keeps the checkbox and the button that opens the row working next to the link', async () => {
        const user = userEvent.setup();
        const onSelect = jest.fn();

        render(
            <Table
                caption="People"
                rowKey="id"
                rowName="Name"
                rows={PEOPLE}
                selectable={{ referenceField: 'id', selectedItems: [], onSelect }}
                collapsibleRow={{ renderer: ({ row }) => `${row.name} is ${row.age}` }}
                rowAction={{ linkAttributes: { href: '/' } }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const janeCheckbox = screen.getByRole('checkbox', { name: 'Select Jane Doe' });
        const janeButton = screen.getByRole('button', { name: 'More info about Jane Doe' });
        const janeContent = screen.getByText('Jane Doe is 34');

        await user.click(janeCheckbox);
        expect(onSelect).toHaveBeenCalledWith({ selectedItems: [1], changedItem: 1, checked: true });

        await user.click(janeButton);
        expect(janeContent).toBeVisible();
    });

    it('ends with a footer, and tells its cells how many columns the table has', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                selectable={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn() }}
                footer={{
                    footerAttributes: { id: 'totals', className: 'extra' },
                    rows: [
                        {
                            rowAttributes: { id: 'average' },
                            cells: [
                                {
                                    renderer: 'Average',
                                    cellAttributes: ({ columnCount }) => ({ colSpan: columnCount - 1 }),
                                },
                                { renderer: ({ columnCount }) => `30.5 (${columnCount})` },
                            ],
                        },
                    ],
                }}
                columns={[
                    { header: 'Name', renderer: ({ row }) => row.name },
                    { header: 'Age', renderer: ({ row }) => row.age },
                ]}
            />,
        );

        const groups = screen.getAllByRole('rowgroup');
        const footer = groups[2];
        const row = within(footer).getByRole('row', { name: 'Average 30.5 (3)' });
        const averageCell = within(row).getByRole('cell', { name: 'Average' });
        const ageCell = within(row).getByRole('cell', { name: '30.5 (3)' });

        expect(footer.tagName).toBe('TFOOT');
        expect(footer).toHaveAttribute('id', 'totals');
        expect(footer).toHaveClass(css.foot, 'extra');
        expect(row).toHaveAttribute('id', 'average');
        expect(averageCell).toHaveAttribute('colspan', '2');
        expect(ageCell).toBeInTheDocument();
    });

    it.each([
        ['while loading', { loading: true }],
        ['with an error', { error: true }],
        ['without rows', { rows: NOBODY }],
        ['without footer rows', { footer: { rows: [] } }],
        ['with only footer rows without cells', { footer: { rows: [{ cells: [] }] } }],
    ])('leaves the footer out %s', (_, state) => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                footer={{ rows: [{ cells: [{ renderer: 'Average' }] }] }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
                {...state}
            />,
        );

        const groups = screen.getAllByRole('rowgroup');
        const footer = groups.find(group => group.tagName === 'TFOOT');

        expect(footer).toBeUndefined();
    });

    it('leaves out a footer row without cells', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                footer={{ rows: [{ cells: [] }, { cells: [{ renderer: 'Average' }] }] }}
                columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
            />,
        );

        const groups = screen.getAllByRole('rowgroup');
        const footerRows = within(groups[2]).getAllByRole('row');

        expect(footerRows).toHaveLength(1);
        expect(footerRows[0]).toHaveTextContent('Average');
    });

    it.each([
        { state: 'with rows', props: {} },
        { state: 'without rows', props: { rows: [] as Person[] } },
        { state: 'loading', props: { loading: true } },
        { state: 'with an error', props: { error: true } },
        { state: 'stacked', props: { stacked: { stackBelow: 'tablet' } } },
    ] as const)('has no accessibility violations $state', async ({ props }) => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rowName="Name"
                rows={PEOPLE}
                sortable={{ activeSortKey: 'name', activeSortDirection: 'ascending', onSort: jest.fn() }}
                selectable={{ referenceField: 'id', selectedItems: [1], onSelect: jest.fn(), onSelectAll: jest.fn() }}
                collapsibleRow={{ renderer: 'Extra content' }}
                rowAction={{ type: 'button', buttonAttributes: { onClick: jest.fn() } }}
                columns={[{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }]}
                {...props}
            />,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });

    it('has no accessibility violations with an opened row', async () => {
        const user = userEvent.setup();
        render(<StackedPeople stacked={{ stackBelow: 'tablet' }} />);

        const [firstRowButton] = screen.getAllByRole('button', { expanded: false });

        await user.click(firstRowButton);

        const results = await runAxe();

        expect(firstRowButton).toHaveAttribute('aria-expanded', 'true');
        expect(results).toHaveNoViolations();
    });
});
