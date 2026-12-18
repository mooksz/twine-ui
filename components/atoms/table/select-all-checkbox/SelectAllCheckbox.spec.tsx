import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { dictionary } from '@/dictionary/dictionary';
import type { TableSelectableConfig } from '../types/table-selectable-config';
import { SelectAllCheckbox } from './SelectAllCheckbox';
import css from './SelectAllCheckbox.module.scss';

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

        const checkbox = screen.getByRole('checkbox', { name: dictionary('table.selectAll') });

        expect(checkbox).toBePartiallyChecked();

        await user.click(checkbox);

        expect(onSelectAll).toHaveBeenCalledWith({ selectedItems: [99, 1, 2], changedItems: [2], checked: true });
    });

    it('has only a hidden text in the header without onSelectAll', () => {
        render(
            <SelectAllCheckbox
                isInHeader
                rows={PEOPLE}
                selectable={{ referenceField: 'id', selectedItems: [], onSelect: vi.fn() }}
            />,
        );

        const checkbox = screen.queryByRole('checkbox');
        const hiddenText = screen.getByText(dictionary('table.select'));

        expect(checkbox).not.toBeInTheDocument();
        expect(hiddenText).toHaveClass('sr-only');
    });

    it('renders nothing outside the header when every row shown is disabled', () => {
        const { container } = render(
            <SelectAllCheckbox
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

    it('only hides its label in the header', () => {
        const selectable: TableSelectableConfig<Person> = {
            referenceField: 'id',
            selectedItems: [],
            onSelect: vi.fn(),
            onSelectAll: vi.fn(),
        };
        const { rerender } = render(<SelectAllCheckbox rows={PEOPLE} selectable={selectable} />);

        const label = screen.getByText(dictionary('table.selectAll'));

        expect(label).not.toHaveClass('sr-only');

        rerender(<SelectAllCheckbox isInHeader rows={PEOPLE} selectable={selectable} />);

        const headerCheckboxLabel = screen.getByRole('checkbox').closest('label');

        expect(label).toHaveClass(css['header-label'], 'sr-only');
        expect(headerCheckboxLabel).toHaveClass(css['header-checkbox']);
    });
});
