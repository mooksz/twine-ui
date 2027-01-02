// Generated from BottomSelectAllRow.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { TableSelectableConfig } from '../types/table-selectable-config';
import { BottomSelectAllRow } from './BottomSelectAllRow';

type Person = { id: number; name: string };

type SelectAllLabelState = { selectedCount: number };

const PEOPLE: Person[] = [
    { id: 1, name: 'Jane Doe' },
    { id: 2, name: 'John Smith' },
    { id: 3, name: 'Alex Johnson' },
];

const SELECTABLE_CONFIG: TableSelectableConfig<Person> = {
    referenceField: 'id',
    selectedItems: [],
    onSelect: jest.fn(),
    onSelectAll: jest.fn(),
    selectAllPosition: 'both',
};

function createFooter() {
    const table = document.createElement('table');

    document.body.append(table);

    return table.createTFoot();
}

describe('BottomSelectAllRow', () => {
    it('shows a dash when some rows are selected, and selects the rest without disabled rows', async () => {
        const user = userEvent.setup();
        const onSelectAll = jest.fn();
        render(
            <BottomSelectAllRow
                rows={PEOPLE}
                selectableConfig={{ ...SELECTABLE_CONFIG, selectedItems: [1], onSelectAll, disabledItems: [3] }}
                columnCount={2}
            />,
            { container: createFooter() },
        );

        const checkbox = screen.getByRole('checkbox');

        expect(checkbox).toBePartiallyChecked();

        await user.click(checkbox);

        expect(onSelectAll).toHaveBeenCalledWith({ selectedItems: [1, 2], changedItems: [2], checked: true });
    });

    it.each([
        { type: 'a string', selectAllLabel: 'Invite 0 people' },
        {
            type: 'a callback',
            selectAllLabel: ({ selectedCount }: SelectAllLabelState) => `Invite ${selectedCount} people`,
        },
    ])('shows selectAllLabel as $type', ({ selectAllLabel }) => {
        render(
            <BottomSelectAllRow
                rows={PEOPLE}
                selectableConfig={{ ...SELECTABLE_CONFIG, selectAllLabel }}
                columnCount={2}
            />,
            { container: createFooter() },
        );

        const label = screen.getByText('Invite 0 people');

        expect(label).not.toHaveClass('sr-only');
    });
});
