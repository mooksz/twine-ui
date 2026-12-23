// Generated from SortSelect.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { dictionary } from '@/dictionary/dictionary';
import selectCss from '../../../select/Select.module.scss';
import type { TableColumn } from '../../types/table-column';
import { SortSelect } from './SortSelect';

type Person = { id: number; name: string; age: number; city: string };

const COLUMNS: TableColumn<Person, 'name' | 'age'>[] = [
    { header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name },
    { header: 'Age', sortableKey: 'age', renderer: ({ row }) => row.age },
    { header: 'City', renderer: ({ row }) => row.city },
];

describe('SortSelect', () => {
    it('has an option per direction for each sortable column', async () => {
        const user = userEvent.setup();

        render(
            <SortSelect
                columns={COLUMNS}
                sortable={{ activeSortKey: 'name', activeSortDirection: 'ascending', onSort: jest.fn() }}
            />,
        );

        const select = screen.getByRole('combobox');

        await user.click(select);

        const options = await screen.findAllByRole('option');
        const optionTexts = options.map(option => option.textContent);

        expect(optionTexts).toEqual(['Name (ascending)', 'Name (descending)', 'Age (ascending)', 'Age (descending)']);
    });

    it('calls onSort with the key and direction of the chosen option', async () => {
        const user = userEvent.setup();
        const onSort = jest.fn();

        render(
            <SortSelect
                columns={COLUMNS}
                sortable={{ activeSortKey: 'name', activeSortDirection: 'ascending', onSort }}
            />,
        );

        const select = screen.getByRole('combobox');

        await user.click(select);

        const nameDescendingOption = await screen.findByRole('option', { name: 'Name (descending)' });

        await user.click(nameDescendingOption);

        expect(onSort).toHaveBeenCalledTimes(1);
        expect(onSort).toHaveBeenCalledWith({ sortKey: 'name', direction: 'descending' });
    });

    it('is named "Sort by" and shows the active sort, without a button to clear it', () => {
        render(
            <SortSelect
                columns={COLUMNS}
                sortable={{ activeSortKey: 'age', activeSortDirection: 'descending', onSort: jest.fn() }}
            />,
        );

        const select = screen.getByRole('combobox', { name: dictionary('table.sortBy') });
        const clearButton = screen.queryByRole('button', { name: dictionary('clearButton.label') });

        expect(select).toHaveTextContent('Age (descending)');
        expect(clearButton).not.toBeInTheDocument();
    });

    it('shows the placeholder while no sort is active', () => {
        render(
            <SortSelect
                columns={COLUMNS}
                sortable={{ activeSortKey: null, activeSortDirection: null, onSort: jest.fn() }}
            />,
        );

        const select = screen.getByRole('combobox');

        expect(select).toHaveTextContent(dictionary('select.placeholder'));
    });

    it('passes sortSelectAttributes on to the Select, which keeps its name', () => {
        render(
            <SortSelect
                columns={COLUMNS}
                sortable={{
                    activeSortKey: null,
                    activeSortDirection: null,
                    onSort: jest.fn(),
                    sortSelectAttributes: {
                        id: 'sort',
                        'aria-describedby': 'sort-help',
                        'data-track': 'sort',
                        className: 'sort',
                    },
                }}
            />,
        );

        const select = screen.getByRole('combobox', { name: dictionary('table.sortBy') });

        expect(select).toHaveAttribute('id', 'sort');
        expect(select).toHaveAttribute('aria-describedby', 'sort-help');
        expect(select).toHaveAttribute('data-track', 'sort');
        expect(select).toHaveClass(selectCss.select, 'sort');
    });
});
