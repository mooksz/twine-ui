// Generated from SelectAllCheckbox.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { DICTIONARIES } from '@/dictionary/dictionaries';
import type { TableSelectableConfig } from '../types/table-selectable-config';
import { SelectAllCheckbox } from './SelectAllCheckbox';
import css from './SelectAllCheckbox.module.scss';

const { t } = DICTIONARIES.en;

type Person = { id: number; name: string };

const PEOPLE: Person[] = [
    { id: 1, name: 'Jane Doe' },
    { id: 2, name: 'John Smith' },
    { id: 3, name: 'Alex Johnson' },
];

describe('SelectAllCheckbox', () => {
    it('shows a dash when some rows are selected, and selects the rest without disabled rows', async () => {
        const user = userEvent.setup();
        const onSelectAll = jest.fn();

        render(
            <SelectAllCheckbox
                location="header"
                rows={PEOPLE}
                selectableConfig={{
                    referenceField: 'id',
                    selectedItems: [99, 1],
                    onSelect: jest.fn(),
                    onSelectAll,
                    disabledItems: [3],
                }}
            />,
        );

        const checkbox = screen.getByRole('checkbox', { name: t('table.selectAll') });

        expect(checkbox).toBePartiallyChecked();

        await user.click(checkbox);

        expect(onSelectAll).toHaveBeenCalledWith({ selectedItems: [99, 1, 2], changedItems: [2], checked: true });
    });

    it('renders nothing without onSelectAll', () => {
        const { container } = render(
            <SelectAllCheckbox
                location="stacked-controls"
                rows={PEOPLE}
                selectableConfig={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn() }}
            />,
        );

        expect(container).toBeEmptyDOMElement();
    });

    it('renders nothing when every row shown is disabled', () => {
        const { container } = render(
            <SelectAllCheckbox
                location="stacked-controls"
                rows={PEOPLE}
                selectableConfig={{
                    referenceField: 'id',
                    selectedItems: [],
                    onSelect: jest.fn(),
                    onSelectAll: jest.fn(),
                    disabledItems: [1, 2, 3],
                }}
            />,
        );

        expect(container).toBeEmptyDOMElement();
    });

    it.each([
        { location: 'header', selectAllPosition: 'top', id: 'select-all' },
        { location: 'stacked-controls', selectAllPosition: 'top', id: null },
        { location: 'bottom', selectAllPosition: 'bottom', id: 'select-all' },
        { location: 'header', selectAllPosition: 'both', id: 'select-all' },
        { location: 'stacked-controls', selectAllPosition: 'both', id: null },
        { location: 'bottom', selectAllPosition: 'both', id: null },
    ] as const)(
        'has the id $id in $location with $selectAllPosition and checkAllCheckboxAttributes as an object',
        ({ location, selectAllPosition, id }) => {
            const ref = createRef<HTMLElement>();
            const { container } = render(
                <SelectAllCheckbox
                    location={location}
                    rows={PEOPLE}
                    selectableConfig={{
                        referenceField: 'id',
                        selectedItems: [],
                        onSelect: jest.fn(),
                        onSelectAll: jest.fn(),
                        selectAllPosition,
                        checkAllCheckboxAttributes: {
                            id: 'select-all',
                            name: 'everyone',
                            ref,
                            'aria-describedby': 'people-help',
                        },
                    }}
                />,
            );

            const checkbox = screen.getByRole('checkbox');
            const input = container.querySelector('input');
            const elementWithId = container.querySelector('#select-all');

            expect(checkbox).toHaveAttribute('aria-describedby', 'people-help');
            expect(elementWithId?.id ?? null).toBe(id);
            expect(input?.name).toBe(id ? 'everyone' : '');
            expect(ref.current).toBe(id ? checkbox : null);
        },
    );

    it.each([
        { location: 'header', id: 'select-all-top' },
        { location: 'bottom', id: 'select-all-bottom' },
    ] as const)('has the id $id in $location from a checkAllCheckboxAttributes callback', ({ location, id }) => {
        const { container } = render(
            <SelectAllCheckbox
                location={location}
                rows={PEOPLE}
                selectableConfig={{
                    referenceField: 'id',
                    selectedItems: [],
                    onSelect: jest.fn(),
                    onSelectAll: jest.fn(),
                    selectAllPosition: 'both',
                    checkAllCheckboxAttributes: ({ position }) => ({ id: `select-all-${position}` }),
                }}
            />,
        );

        const elementWithId = container.querySelector(`#${id}`);

        expect(elementWithId).toBeInTheDocument();
    });

    it('only hides its label in the header', () => {
        const selectableConfig: TableSelectableConfig<Person> = {
            referenceField: 'id',
            selectedItems: [],
            onSelect: jest.fn(),
            onSelectAll: jest.fn(),
        };
        const { rerender } = render(
            <SelectAllCheckbox location="stacked-controls" rows={PEOPLE} selectableConfig={selectableConfig} />,
        );

        const label = screen.getByText(t('table.selectAll'));

        expect(label).not.toHaveClass('sr-only');

        rerender(<SelectAllCheckbox location="header" rows={PEOPLE} selectableConfig={selectableConfig} />);

        const headerCheckboxLabel = screen.getByRole('checkbox').closest('label');

        expect(label).toHaveClass('sr-only');
        expect(headerCheckboxLabel).toHaveClass(css.checkbox);
    });
});
