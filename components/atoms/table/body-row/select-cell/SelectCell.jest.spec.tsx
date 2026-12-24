// Generated from SelectCell.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SelectCell } from './SelectCell';
import css from './SelectCell.module.scss';

type Person = { id: number; name: string };

const JANE: Person = { id: 1, name: 'Jane Doe' };

describe('SelectCell', () => {
    it('adds its row to the selected items when ticked', async () => {
        const user = userEvent.setup();
        const onSelect = jest.fn();

        render(
            <table>
                <tbody>
                    <tr>
                        <SelectCell
                            row={JANE}
                            rowIndex={0}
                            rowNameIds="jane-name"
                            selectableConfig={{ referenceField: 'id', selectedItems: [2], onSelect }}
                        />
                    </tr>
                </tbody>
            </table>,
        );

        const checkbox = screen.getByRole('checkbox');

        expect(checkbox).not.toBeChecked();

        await user.click(checkbox);

        expect(onSelect).toHaveBeenCalledWith({ selectedItems: [2, 1], changedItem: 1, checked: true });
    });

    it('removes its row from the selected items when unticked', async () => {
        const user = userEvent.setup();
        const onSelect = jest.fn();

        render(
            <table>
                <tbody>
                    <tr>
                        <SelectCell
                            row={JANE}
                            rowIndex={0}
                            rowNameIds="jane-name"
                            selectableConfig={{ referenceField: 'id', selectedItems: [1, 2], onSelect }}
                        />
                    </tr>
                </tbody>
            </table>,
        );

        const checkbox = screen.getByRole('checkbox');

        expect(checkbox).toBeChecked();

        await user.click(checkbox);

        expect(onSelect).toHaveBeenCalledWith({ selectedItems: [2], changedItem: 1, checked: false });
    });

    it.each([
        { title: 'a list with its row', disabledItems: [1], isDisabled: true },
        { title: 'a list without its row', disabledItems: [2], isDisabled: false },
    ])('is disabled: $isDisabled when disabledItems is $title', ({ disabledItems, isDisabled }) => {
        render(
            <table>
                <tbody>
                    <tr>
                        <SelectCell
                            row={JANE}
                            rowIndex={0}
                            rowNameIds="jane-name"
                            selectableConfig={{
                                referenceField: 'id',
                                selectedItems: [],
                                onSelect: jest.fn(),
                                disabledItems,
                            }}
                        />
                    </tr>
                </tbody>
            </table>,
        );

        const checkbox = screen.getByRole('checkbox');

        expect(checkbox.hasAttribute('data-disabled')).toBe(isDisabled);
    });

    it('is greyed out with disabled, but keeps its tick', () => {
        render(
            <table>
                <tbody>
                    <tr>
                        <SelectCell
                            row={JANE}
                            rowIndex={0}
                            rowNameIds="jane-name"
                            selectableConfig={{
                                referenceField: 'id',
                                selectedItems: [1],
                                onSelect: jest.fn(),
                                disabled: true,
                            }}
                        />
                    </tr>
                </tbody>
            </table>,
        );

        const checkbox = screen.getByRole('checkbox');

        expect(checkbox).toHaveAttribute('data-disabled');
        expect(checkbox).toBeChecked();
    });

    it('is named "Select" plus the elements that name the row', () => {
        render(
            <table>
                <tbody>
                    <tr>
                        <SelectCell
                            row={JANE}
                            rowIndex={0}
                            rowNameIds="jane-name"
                            selectableConfig={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn() }}
                        />
                        <td id="jane-name">Jane Doe</td>
                    </tr>
                </tbody>
            </table>,
        );

        const checkbox = screen.getByRole('checkbox', { name: 'Select Jane Doe' });

        expect(checkbox).toBeInTheDocument();
    });

    it('passes rowCheckboxAttributes and cellAttributes on', () => {
        render(
            <table>
                <tbody>
                    <tr>
                        <SelectCell
                            row={JANE}
                            rowIndex={0}
                            rowNameIds="jane-name"
                            selectableConfig={{
                                referenceField: 'id',
                                selectedItems: [],
                                onSelect: jest.fn(),
                                rowCheckboxAttributes: {
                                    'aria-describedby': 'people-help',
                                    className: 'extra-checkbox',
                                },
                                cellAttributes: { id: 'select-cell', className: 'extra' },
                            }}
                        />
                    </tr>
                </tbody>
            </table>,
        );

        const checkbox = screen.getByRole('checkbox');
        const checkboxLabel = checkbox.closest('label');
        const cell = screen.getByRole('cell');

        expect(checkbox).toHaveAttribute('aria-describedby', 'people-help');
        expect(checkboxLabel).toHaveClass(css.checkbox, 'extra-checkbox');
        expect(cell).toHaveAttribute('id', 'select-cell');
        expect(cell).toHaveClass(css.cell, 'extra');
    });

    it('builds rowCheckboxAttributes and cellAttributes from the row when given functions', () => {
        render(
            <table>
                <tbody>
                    <tr>
                        <SelectCell
                            row={JANE}
                            rowIndex={3}
                            rowNameIds="jane-name"
                            selectableConfig={{
                                referenceField: 'id',
                                selectedItems: [],
                                onSelect: jest.fn(),
                                rowCheckboxAttributes: ({ row }) => ({ 'aria-describedby': `help-${row.id}` }),
                                cellAttributes: ({ rowIndex }) => ({
                                    id: `select-${rowIndex}`,
                                    className: ({ row }) => `person-${row.id}`,
                                }),
                            }}
                        />
                    </tr>
                </tbody>
            </table>,
        );

        const checkbox = screen.getByRole('checkbox');
        const cell = screen.getByRole('cell');

        expect(checkbox).toHaveAttribute('aria-describedby', 'help-1');
        expect(cell).toHaveAttribute('id', 'select-3');
        expect(cell).toHaveClass(css.cell, 'person-1');
    });

    it('keeps string keys as strings', async () => {
        const user = userEvent.setup();
        const onSelect = jest.fn();

        render(
            <table>
                <tbody>
                    <tr>
                        <SelectCell
                            row={JANE}
                            rowIndex={0}
                            rowNameIds="jane-name"
                            selectableConfig={{ referenceField: 'name', selectedItems: [], onSelect }}
                        />
                    </tr>
                </tbody>
            </table>,
        );

        const checkbox = screen.getByRole('checkbox');

        await user.click(checkbox);

        expect(onSelect).toHaveBeenCalledWith({ selectedItems: ['Jane Doe'], changedItem: 'Jane Doe', checked: true });
    });

    it("replaces the checkbox's own text with rowCheckboxLabel, before the row's name", () => {
        render(
            <table>
                <tbody>
                    <tr>
                        <SelectCell
                            row={JANE}
                            rowIndex={0}
                            rowNameIds="jane-name"
                            selectableConfig={{
                                referenceField: 'id',
                                selectedItems: [],
                                onSelect: jest.fn(),
                                rowCheckboxLabel: 'Invite',
                            }}
                        />
                        <td id="jane-name">Jane Doe</td>
                    </tr>
                </tbody>
            </table>,
        );

        const checkbox = screen.getByRole('checkbox', { name: 'Invite Jane Doe' });

        expect(checkbox).toBeInTheDocument();
    });
});
