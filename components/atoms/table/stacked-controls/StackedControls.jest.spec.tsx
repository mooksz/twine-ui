// Generated from StackedControls.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DICTIONARIES } from '@/dictionary/dictionaries';
import type { TableColumn } from '../types/table-column';
import { StackedControls } from './StackedControls';

const { t } = DICTIONARIES.en;

jest.mock('next/navigation', () => ({ __esModule: true, useRouter: () => ({ replace: jest.fn() }) }));

type Person = { id: number; name: string };

const PEOPLE: Person[] = [
    { id: 1, name: 'Jane Doe' },
    { id: 2, name: 'John Smith' },
    { id: 3, name: 'Alex Johnson' },
];

const COLUMNS: TableColumn<Person, 'name'>[] = [
    { header: 'Name', sortableKey: 'name', renderer: ({ row }) => row.name },
];

const UNSORTABLE_COLUMNS: TableColumn<Person>[] = [{ header: 'Name', renderer: ({ row }) => row.name }];

describe('StackedControls', () => {
    it('only has the "Sort by" Select with only sortable', () => {
        render(
            <StackedControls
                stacked={{ stackBelow: 'tablet' }}
                columns={COLUMNS}
                rows={PEOPLE}
                sortable={{ activeSortKey: 'name', activeSortDirection: 'ascending', onSort: jest.fn() }}
            />,
        );

        const sortSelect = screen.getByRole('combobox', { name: t('table.sortBy') });
        const checkbox = screen.queryByRole('checkbox');

        expect(sortSelect).toBeInTheDocument();
        expect(checkbox).not.toBeInTheDocument();
    });

    it('only has the "Select all" checkbox with only selectable', () => {
        render(
            <StackedControls
                stacked={{ stackBelow: 'tablet' }}
                columns={COLUMNS}
                rows={PEOPLE}
                selectableConfig={{
                    referenceField: 'id',
                    selectedItems: [],
                    onSelect: jest.fn(),
                    onSelectAll: jest.fn(),
                }}
            />,
        );

        const checkbox = screen.getByRole('checkbox', { name: t('table.selectAll') });
        const sortSelect = screen.queryByRole('combobox');

        expect(checkbox).toBeInTheDocument();
        expect(sortSelect).not.toBeInTheDocument();
    });

    it('clears the rows shown, keeping other pages and disabled rows', async () => {
        const user = userEvent.setup();
        const onSelectAll = jest.fn();

        render(
            <StackedControls
                stacked={{ stackBelow: 'tablet' }}
                columns={COLUMNS}
                rows={PEOPLE}
                selectableConfig={{
                    referenceField: 'id',
                    selectedItems: [99, 1, 2, 3],
                    onSelect: jest.fn(),
                    onSelectAll,
                    disabledItems: [3],
                }}
            />,
        );

        const checkbox = screen.getByRole('checkbox');

        await user.click(checkbox);

        expect(onSelectAll).toHaveBeenCalledWith({ selectedItems: [99, 3], changedItems: [1, 2], checked: false });
    });

    it("passes checkAllCheckboxAttributes on, without the id that's on the header's checkbox", () => {
        render(
            <StackedControls
                stacked={{ stackBelow: 'tablet' }}
                columns={COLUMNS}
                rows={PEOPLE}
                selectableConfig={{
                    referenceField: 'id',
                    selectedItems: [],
                    onSelect: jest.fn(),
                    onSelectAll: jest.fn(),
                    checkAllCheckboxAttributes: { id: 'select-all', 'aria-describedby': 'people-help' },
                }}
            />,
        );

        const checkbox = screen.getByRole('checkbox');

        expect(checkbox).toHaveAttribute('aria-describedby', 'people-help');
        expect(checkbox).not.toHaveAttribute('id', 'select-all');
    });

    it('is empty without sortable and selectable', () => {
        const { container } = render(
            <StackedControls stacked={{ stackBelow: 'tablet' }} columns={COLUMNS} rows={PEOPLE} />,
        );

        expect(container.firstChild).toBeEmptyDOMElement();
    });

    it('is empty when no column is sortable and there is no onSelectAll', () => {
        const { container } = render(
            <StackedControls
                stacked={{ stackBelow: 'tablet' }}
                columns={UNSORTABLE_COLUMNS}
                rows={PEOPLE}
                sortable={{ activeSortKey: null, activeSortDirection: null, onSort: jest.fn() }}
                selectableConfig={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn() }}
            />,
        );

        expect(container.firstChild).toBeEmptyDOMElement();
    });
});
