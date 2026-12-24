// Generated from BottomSelectAll.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { TableSelectableConfig } from '../types/table-selectable-config';
import { BottomSelectAll } from './BottomSelectAll';

type Person = { id: number; name: string };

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

describe('BottomSelectAll', () => {
    it('shows a dash when some rows are selected, and selects the rest without disabled rows', async () => {
        const user = userEvent.setup();
        const onSelectAll = jest.fn();
        render(
            <BottomSelectAll
                rows={PEOPLE}
                selectableConfig={{
                    referenceField: 'id',
                    selectedItems: [1],
                    onSelect: jest.fn(),
                    onSelectAll,
                    disabledItems: [3],
                    selectAllPosition: 'both',
                }}
            />,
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
            selectAllLabel: ({ selectedCount }: { selectedCount: number }) => `Invite ${selectedCount} people`,
        },
    ])('shows selectAllLabel as $type', ({ selectAllLabel }) => {
        render(<BottomSelectAll rows={PEOPLE} selectableConfig={{ ...SELECTABLE_CONFIG, selectAllLabel }} />);

        const label = screen.getByText('Invite 0 people');

        expect(label).not.toHaveClass('sr-only');
    });
});
