// Generated from SelectAllCell.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { dictionary } from '@/dictionary/dictionary';
import { SelectAllCell } from './SelectAllCell';
import css from './SelectAllCell.module.scss';

type Person = { id: number; name: string };

const PEOPLE: Person[] = [
    { id: 1, name: 'Jane Doe' },
    { id: 2, name: 'John Smith' },
    { id: 3, name: 'Alex Johnson' },
];

const NOBODY: Person[] = [];

describe('SelectAllCell', () => {
    it('adds the rows shown to the selected items, without duplicates or disabled rows', async () => {
        const user = userEvent.setup();
        const onSelectAll = jest.fn();

        render(
            <table>
                <thead>
                    <tr>
                        <SelectAllCell
                            rows={PEOPLE}
                            selectableConfig={{
                                referenceField: 'id',
                                selectedItems: [99, 1],
                                onSelect: jest.fn(),
                                onSelectAll,
                                disabledItems: [3],
                            }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const checkbox = screen.getByRole('checkbox', { name: dictionary('table.selectAll') });

        await user.click(checkbox);

        expect(onSelectAll).toHaveBeenCalledWith({ selectedItems: [99, 1, 2], changedItems: [2], checked: true });
    });

    it('clears the rows shown, keeping other pages and disabled rows', async () => {
        const user = userEvent.setup();
        const onSelectAll = jest.fn();

        render(
            <table>
                <thead>
                    <tr>
                        <SelectAllCell
                            rows={PEOPLE}
                            selectableConfig={{
                                referenceField: 'id',
                                selectedItems: [99, 1, 2, 3],
                                onSelect: jest.fn(),
                                onSelectAll,
                                disabledItems: [3],
                            }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const checkbox = screen.getByRole('checkbox');

        await user.click(checkbox);

        expect(onSelectAll).toHaveBeenCalledWith({ selectedItems: [99, 3], changedItems: [1, 2], checked: false });
    });

    it.each([
        { title: 'no row shown is ticked', selectedItems: [99], disabledItems: [], state: 'false' },
        { title: 'some rows are ticked', selectedItems: [1], disabledItems: [], state: 'mixed' },
        { title: 'every row is ticked', selectedItems: [1, 2, 3], disabledItems: [], state: 'true' },
        { title: 'only a disabled row is ticked', selectedItems: [3], disabledItems: [3], state: 'false' },
        { title: 'every enabled row is ticked', selectedItems: [1, 2], disabledItems: [3], state: 'true' },
    ])('has aria-checked $state when $title', ({ selectedItems, disabledItems, state }) => {
        render(
            <table>
                <thead>
                    <tr>
                        <SelectAllCell
                            rows={PEOPLE}
                            selectableConfig={{
                                referenceField: 'id',
                                selectedItems,
                                onSelect: jest.fn(),
                                onSelectAll: jest.fn(),
                                disabledItems,
                            }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const checkbox = screen.getByRole('checkbox');

        expect(checkbox).toHaveAttribute('aria-checked', state);
    });

    it('is greyed out with disabled, but keeps its tick while a row in disabledItems is not ticked', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <SelectAllCell
                            rows={PEOPLE}
                            selectableConfig={{
                                referenceField: 'id',
                                selectedItems: [1, 2],
                                onSelect: jest.fn(),
                                onSelectAll: jest.fn(),
                                disabledItems: [3],
                                disabled: true,
                            }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const checkbox = screen.getByRole('checkbox');

        expect(checkbox).toHaveAttribute('data-disabled');
        expect(checkbox).toBeChecked();
    });

    it.each([
        { title: 'every row shown is disabled', rows: PEOPLE, disabledItems: [1, 2, 3] },
        { title: 'there are no rows', rows: NOBODY, disabledItems: [] },
    ])('has no checkbox when $title', ({ rows, disabledItems }) => {
        render(
            <table>
                <thead>
                    <tr>
                        <SelectAllCell
                            rows={rows}
                            selectableConfig={{
                                referenceField: 'id',
                                selectedItems: [],
                                onSelect: jest.fn(),
                                onSelectAll: jest.fn(),
                                disabledItems,
                            }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const checkbox = screen.queryByRole('checkbox');

        expect(checkbox).not.toBeInTheDocument();
    });

    it('passes checkAllCheckboxAttributes on, also to disable only this checkbox', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <SelectAllCell
                            rows={PEOPLE}
                            selectableConfig={{
                                referenceField: 'id',
                                selectedItems: [],
                                onSelect: jest.fn(),
                                onSelectAll: jest.fn(),
                                checkAllCheckboxAttributes: {
                                    'aria-describedby': 'people-help',
                                    className: 'extra',
                                    disabled: true,
                                },
                            }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const checkbox = screen.getByRole('checkbox');

        const label = checkbox.closest('label');

        expect(label).toHaveClass('extra');
        expect(checkbox).toHaveAttribute('aria-describedby', 'people-help');
        expect(checkbox).toHaveAttribute('data-disabled');
    });

    it('passes headerCellAttributes on to its cell, next to its own class', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <SelectAllCell
                            rows={PEOPLE}
                            selectableConfig={{
                                referenceField: 'id',
                                selectedItems: [],
                                onSelect: jest.fn(),
                                headerCellAttributes: { id: 'select-all-cell', className: 'extra' },
                            }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const cell = screen.getByRole('columnheader');

        expect(cell).toHaveAttribute('id', 'select-all-cell');
        expect(cell).toHaveClass(css.cell, 'extra');
    });

    it('has no checkbox, only a hidden name for the column, without onSelectAll', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <SelectAllCell
                            rows={PEOPLE}
                            selectableConfig={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn() }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader', { name: dictionary('table.select') });
        const text = screen.getByText(dictionary('table.select'));
        const checkbox = screen.queryByRole('checkbox');

        expect(header).toContainElement(text);
        expect(text).toHaveClass('sr-only');
        expect(checkbox).not.toBeInTheDocument();
    });

    it('names its column "Select", also with a checkbox', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <SelectAllCell
                            rows={PEOPLE}
                            selectableConfig={{
                                referenceField: 'id',
                                selectedItems: [],
                                onSelect: jest.fn(),
                                onSelectAll: jest.fn(),
                            }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader');
        const checkbox = screen.getByRole('checkbox', { name: dictionary('table.selectAll') });

        expect(header).toHaveAccessibleName(dictionary('table.select'));
        expect(checkbox).toBeInTheDocument();
    });
});
