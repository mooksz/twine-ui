// Generated from HeadCell.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { TableColumn } from '../../types/table-column';
import { HeadCell } from './HeadCell';
import css from './HeadCell.module.scss';

type Person = { id: number; name: string };

describe('HeadCell', () => {
    it('heads its column with the label', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person> column={{ label: 'Name', cellRenderer: ({ row }) => row.name }} />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader', { name: 'Name' });

        expect(header).toHaveAttribute('scope', 'col');
    });

    it('hides the label visually, keeping it for screen readers', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{ label: 'Name', labelSrOnly: true, cellRenderer: ({ row }) => row.name }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader', { name: 'Name' });
        const label = within(header).getByText('Name');

        expect(label).toHaveClass('sr-only');
    });

    it("passes the column's headerCellAttributes on to the header", () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{
                                label: 'Name',
                                headerCellAttributes: { id: 'name-header', className: 'name' },
                                cellRenderer: ({ row }) => row.name,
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
                            column={{ label: 'Name', sortableKey: 'name', cellRenderer: ({ row }) => row.name }}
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
                            column={{ label: 'Name', sortableKey: 'name', cellRenderer: ({ row }) => row.name }}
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
                            column={{ label: 'Name', sortableKey: 'name', cellRenderer: ({ row }) => row.name }}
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
                            column={{ label: 'Name', sortableKey: 'name', cellRenderer: ({ row }) => row.name }}
                            sortable={{ activeSortKey: 'name', activeSortDirection: 'ascending', onSort: jest.fn() }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader');
        const icon = header.querySelector('svg');

        expect(header).toHaveAttribute('aria-sort', 'ascending');
        expect(icon).toHaveClass('lucide-arrow-up', css['sort-icon'], css.active);
    });

    it('marks the active column as sorted descending, with an active icon', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{ label: 'Name', sortableKey: 'name', cellRenderer: ({ row }) => row.name }}
                            sortable={{ activeSortKey: 'name', activeSortDirection: 'descending', onSort: jest.fn() }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader');
        const icon = header.querySelector('svg');

        expect(header).toHaveAttribute('aria-sort', 'descending');
        expect(icon).toHaveClass('lucide-arrow-down', css['sort-icon'], css.active);
    });

    it('leaves a sortable column that is not the active one unmarked', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{ label: 'Name', sortableKey: 'name', cellRenderer: ({ row }) => row.name }}
                            sortable={{ activeSortKey: 'age', activeSortDirection: 'ascending', onSort: jest.fn() }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader');
        const icon = header.querySelector('svg');

        expect(header).not.toHaveAttribute('aria-sort');
        expect(icon).toHaveClass('lucide-arrow-up-down', css['sort-icon']);
        expect(icon).not.toHaveClass(css.active);
    });

    it('renders a plain header for a column without a sortableKey', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{ label: 'Name', cellRenderer: ({ row }) => row.name }}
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
                            column={{ label: 'Name', sortableKey: 'name', cellRenderer: ({ row }) => row.name }}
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
        expect(icon).not.toHaveClass(css.active);
        expect(onSort).toHaveBeenCalledWith({ sortKey: 'name', direction: 'ascending' });
    });

    it('leaves the active column unmarked when it has no direction', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{ label: 'Name', sortableKey: 'name', cellRenderer: ({ row }) => row.name }}
                            sortable={{ activeSortKey: 'name', activeSortDirection: null, onSort: jest.fn() }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader');
        const icon = header.querySelector('svg');

        expect(header).not.toHaveAttribute('aria-sort');
        expect(icon).not.toHaveClass(css.active);
    });

    it('is only dimmed while loading, also without a sortableKey', () => {
        const column: TableColumn<Person> = { label: 'Name', cellRenderer: ({ row }) => row.name };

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
