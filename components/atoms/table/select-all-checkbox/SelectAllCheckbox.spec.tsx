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
                selectableConfig={{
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

    it('renders nothing without onSelectAll', () => {
        const { container } = render(
            <SelectAllCheckbox
                rows={PEOPLE}
                selectableConfig={{ referenceField: 'id', selectedItems: [], onSelect: vi.fn() }}
            />,
        );

        expect(container).toBeEmptyDOMElement();
    });

    it('renders nothing when every row shown is disabled', () => {
        const { container } = render(
            <SelectAllCheckbox
                rows={PEOPLE}
                selectableConfig={{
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
        const selectableConfig: TableSelectableConfig<Person> = {
            referenceField: 'id',
            selectedItems: [],
            onSelect: vi.fn(),
            onSelectAll: vi.fn(),
        };
        const { rerender } = render(<SelectAllCheckbox rows={PEOPLE} selectableConfig={selectableConfig} />);

        const label = screen.getByText(dictionary('table.selectAll'));

        expect(label).not.toHaveClass('sr-only');

        rerender(<SelectAllCheckbox isInHeader rows={PEOPLE} selectableConfig={selectableConfig} />);

        const headerCheckboxLabel = screen.getByRole('checkbox').closest('label');

        expect(label).toHaveClass('sr-only');
        expect(headerCheckboxLabel).toHaveClass(css.checkbox);
    });
});
