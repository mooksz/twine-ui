// Generated from HeadCell.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { TableColumn } from '../../types/table-column';
import { HeadCell } from './HeadCell';
import css from './HeadCell.module.scss';
import sortButtonCss from './sort-button/SortButton.module.scss';

jest.mock('next/navigation', () => ({ __esModule: true, useRouter: () => ({ replace: jest.fn() }) }));

type Person = { id: number; name: string };

describe('HeadCell', () => {
    it('heads its column with the header', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person> column={{ header: 'Name', renderer: ({ row }) => row.name }} />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader', { name: 'Name' });

        expect(header).toHaveAttribute('scope', 'col');
    });

    it('hides the header visually, keeping it for screen readers', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{ header: 'Name', headerSrOnly: true, renderer: ({ row }) => row.name }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader', { name: 'Name' });
        const headerText = within(header).getByText('Name');

        expect(headerText).toHaveClass('sr-only');
    });

    it("passes the column's headerCellAttributes on to the header", () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{
                                header: 'Name',
                                headerCellAttributes: { id: 'name-header', className: 'name' },
                                renderer: ({ row }) => row.name,
                            }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader');

        expect(header).toHaveAttribute('id', 'name-header');
        expect(header).toHaveClass(css.cell, 'name');
    });

    it('sorts a column that is not the active one ascending', async () => {
        const user = userEvent.setup();
        const onSort = jest.fn();

        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }}
                            sortable={{ activeSortKey: 'age', activeSortDirection: 'ascending', onSort }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const sortButton = screen.getByRole('button', { name: 'Name' });

        await user.click(sortButton);

        expect(onSort).toHaveBeenCalledWith({ sortKey: 'name', direction: 'ascending' });
    });

    it('sorts the active column descending when it is ascending', async () => {
        const user = userEvent.setup();
        const onSort = jest.fn();

        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }}
                            sortable={{ activeSortKey: 'name', activeSortDirection: 'ascending', onSort }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const sortButton = screen.getByRole('button', { name: 'Name' });

        await user.click(sortButton);

        expect(onSort).toHaveBeenCalledWith({ sortKey: 'name', direction: 'descending' });
    });

    it('sorts the active column ascending when it is descending', async () => {
        const user = userEvent.setup();
        const onSort = jest.fn();

        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }}
                            sortable={{ activeSortKey: 'name', activeSortDirection: 'descending', onSort }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const sortButton = screen.getByRole('button', { name: 'Name' });

        await user.click(sortButton);

        expect(onSort).toHaveBeenCalledWith({ sortKey: 'name', direction: 'ascending' });
    });

    it('marks the active column as sorted ascending, with an active icon', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }}
                            sortable={{ activeSortKey: 'name', activeSortDirection: 'ascending', onSort: jest.fn() }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader');
        const icon = header.querySelector('svg');

        expect(header).toHaveAttribute('aria-sort', 'ascending');
        expect(icon).toHaveClass('lucide-arrow-up', sortButtonCss['sort-icon'], sortButtonCss.active);
    });

    it('marks the active column as sorted descending, with an active icon', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }}
                            sortable={{ activeSortKey: 'name', activeSortDirection: 'descending', onSort: jest.fn() }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader');
        const icon = header.querySelector('svg');

        expect(header).toHaveAttribute('aria-sort', 'descending');
        expect(icon).toHaveClass('lucide-arrow-down', sortButtonCss['sort-icon'], sortButtonCss.active);
    });

    it('leaves a sortable column that is not the active one unmarked', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }}
                            sortable={{ activeSortKey: 'age', activeSortDirection: 'ascending', onSort: jest.fn() }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader');
        const icon = header.querySelector('svg');

        expect(header).not.toHaveAttribute('aria-sort');
        expect(icon).toHaveClass('lucide-arrow-up-down', sortButtonCss['sort-icon']);
        expect(icon).not.toHaveClass(sortButtonCss.active);
    });

    it('renders a plain header for a column without a sortableKey', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{ header: 'Name', renderer: ({ row }) => row.name }}
                            sortable={{ activeSortKey: 'age', activeSortDirection: 'ascending', onSort: jest.fn() }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader', { name: 'Name' });
        const sortButton = screen.queryByRole('button');

        expect(header).not.toHaveAttribute('aria-sort');
        expect(sortButton).not.toBeInTheDocument();
    });

    it('sorts ascending when no column is the active one yet', async () => {
        const user = userEvent.setup();
        const onSort = jest.fn();

        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }}
                            sortable={{ activeSortKey: null, activeSortDirection: null, onSort }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader');
        const icon = header.querySelector('svg');
        const sortButton = screen.getByRole('button', { name: 'Name' });

        await user.click(sortButton);

        expect(header).not.toHaveAttribute('aria-sort');
        expect(icon).not.toHaveClass(sortButtonCss.active);
        expect(onSort).toHaveBeenCalledWith({ sortKey: 'name', direction: 'ascending' });
    });

    it.each([
        { activeSortKey: null, activeSortDirection: null, description: 'Sort ascending' },
        { activeSortKey: 'name', activeSortDirection: 'descending', description: 'Sort ascending' },
        { activeSortKey: 'name', activeSortDirection: 'ascending', description: 'Sort descending' },
    ] as const)(
        'describes what a click does as "$description" when the direction is $activeSortDirection',
        ({ activeSortKey, activeSortDirection, description }) => {
            render(
                <table>
                    <thead>
                        <tr>
                            <HeadCell<Person>
                                column={{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }}
                                sortable={{ activeSortKey, activeSortDirection, onSort: jest.fn() }}
                            />
                        </tr>
                    </thead>
                </table>,
            );

            const header = screen.getByRole('columnheader');
            const sortButton = screen.getByRole('button');

            expect(sortButton).toHaveAccessibleDescription(description);
            expect(sortButton).toHaveAccessibleName('Name');
            expect(header).toHaveAccessibleName('Name');
        },
    );

    it("describes what a click does with the column's sortLabels", () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{
                                header: 'Name',
                                sortableKey: 'name',
                                sortLabels: { ascending: 'A to Z', descending: 'Z to A' },
                                renderer: ({ row }) => row.name,
                            }}
                            sortable={{ activeSortKey: 'name', activeSortDirection: 'ascending', onSort: jest.fn() }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader', { name: 'Name' });
        const sortButton = screen.getByRole('button', { name: 'Name' });

        expect(sortButton).toHaveAccessibleDescription('Sort Z to A');
        expect(header).toHaveAttribute('aria-sort', 'ascending');
    });

    it('leaves the active column unmarked when it has no direction', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }}
                            sortable={{ activeSortKey: 'name', activeSortDirection: null, onSort: jest.fn() }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader');
        const icon = header.querySelector('svg');

        expect(header).not.toHaveAttribute('aria-sort');
        expect(icon).not.toHaveClass(sortButtonCss.active);
    });

    it("adds sortButtonAttributes to the sort button, next to the table's own class", () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }}
                            sortable={{
                                activeSortKey: null,
                                activeSortDirection: null,
                                onSort: jest.fn(),
                                sortButtonAttributes: { lang: 'en', className: 'sort' },
                            }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const sortButton = screen.getByRole('button');

        expect(sortButton).toHaveAttribute('lang', 'en');
        expect(sortButton).toHaveClass(sortButtonCss['sort-button'], 'sort');
    });

    it('builds the attributes of the sort button from its column', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{ header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name }}
                            sortable={{
                                activeSortKey: null,
                                activeSortDirection: null,
                                onSort: jest.fn(),
                                sortButtonAttributes: ({ column }) => ({ id: `sort-${column.sortableKey}` }),
                            }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const sortButton = screen.getByRole('button');

        expect(sortButton).toHaveAttribute('id', 'sort-name');
    });

    it('does not ask for sort button attributes for a column without a sortableKey', () => {
        const sortButtonAttributes = jest.fn(() => ({}));

        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{ header: 'Name', renderer: ({ row }) => row.name }}
                            sortable={{
                                activeSortKey: null,
                                activeSortDirection: null,
                                onSort: jest.fn(),
                                sortButtonAttributes,
                            }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        expect(sortButtonAttributes).not.toHaveBeenCalled();
    });

    it('is only dimmed while loading, also without a sortableKey', () => {
        const column: TableColumn<Person> = { header: 'Name', renderer: ({ row }) => row.name };

        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell column={column} />
                        <HeadCell column={column} loading />
                    </tr>
                </thead>
            </table>,
        );

        const [header, loadingHeader] = screen.getAllByRole('columnheader');

        expect(header).not.toHaveClass(css.loading);
        expect(loadingHeader).toHaveClass(css.loading);
    });
});
