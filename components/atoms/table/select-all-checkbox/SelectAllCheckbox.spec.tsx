import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SelectAllCheckbox } from './SelectAllCheckbox';

type Person = { id: number; name: string };

const PEOPLE: Person[] = [
    { id: 1, name: 'Jane Doe' },
    { id: 2, name: 'John Smith' },
    { id: 3, name: 'Alex Johnson' },
];

describe('SelectAllCheckbox', () => {
    it('shows a dash when some rows are selected, and selects the rest without disabled rows', async () => {
        const user = userEvent.setup();
        const onSelectAll = vi.fn();

        render(
            <SelectAllCheckbox
                label="Select all"
                rows={PEOPLE}
                selectable={{
                    referenceField: 'id',
                    selectedItems: [99, 1],
                    onSelect: vi.fn(),
                    onSelectAll,
                    disabledItems: [3],
                }}
            />,
        );

        const checkbox = screen.getByRole('checkbox', { name: 'Select all' });

        expect(checkbox).toBePartiallyChecked();

        await user.click(checkbox);

        expect(onSelectAll).toHaveBeenCalledWith({ selectedItems: [99, 1, 2], changedItems: [2], checked: true });
    });

    it('shows the fallback without onSelectAll', () => {
        render(
            <SelectAllCheckbox
                label="Select all"
                fallback="Select"
                rows={PEOPLE}
                selectable={{ referenceField: 'id', selectedItems: [], onSelect: vi.fn() }}
            />,
        );

        const checkbox = screen.queryByRole('checkbox');
        const fallback = screen.getByText('Select');

        expect(checkbox).not.toBeInTheDocument();
        expect(fallback).toBeInTheDocument();
    });

    it('renders nothing without a fallback when every row shown is disabled', () => {
        const { container } = render(
            <SelectAllCheckbox
                label="Select all"
                rows={PEOPLE}
                selectable={{
                    referenceField: 'id',
                    selectedItems: [],
                    onSelect: vi.fn(),
                    onSelectAll: vi.fn(),
                    disabledItems: [1, 2, 3],
                }}
            />,
        );

        expect(container).toBeEmptyDOMElement();
    });
});
