// Generated from ToggleCell.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { OpenRowsProvider } from '../../open-rows-provider/OpenRowsProvider';
import type { TableCollapsibleRowConfig } from '../../types/table-collapsible-row-config';
import { ToggleCell } from './ToggleCell';
import css from './ToggleCell.module.scss';
import buttonCss from './toggle-button/ToggleButton.module.scss';

type Person = { id: number; name: string };

const JANE: Person = { id: 1, name: 'Jane Doe' };

function JaneToggleCell(props: Readonly<Partial<TableCollapsibleRowConfig<Person>>>) {
    const { label, buttonAttributes, buttonCellAttributes } = props;

    return (
        <OpenRowsProvider>
            <table>
                <tbody>
                    <tr>
                        <td id="jane-name">Jane Doe</td>
                        <ToggleCell
                            row={JANE}
                            rowIndex={3}
                            rowKey="1"
                            rowNameIds="jane-name"
                            contentRowId="jane-content"
                            collapsibleRow={{
                                renderer: ({ row }) => row.name,
                                label,
                                buttonAttributes,
                                buttonCellAttributes,
                            }}
                        />
                    </tr>
                </tbody>
            </table>
        </OpenRowsProvider>
    );
}

describe('ToggleCell', () => {
    it('names the button by its label plus the elements that name the row', () => {
        render(<JaneToggleCell label="Contact details of" />);

        const toggle = screen.getByRole('button', { name: 'Contact details of Jane Doe' });

        expect(toggle).toBeInTheDocument();
    });

    it('passes buttonAttributes on to the button and buttonCellAttributes on to its cell', () => {
        render(
            <JaneToggleCell
                buttonAttributes={{ id: 'jane-toggle', className: 'extra-button' }}
                buttonCellAttributes={{ id: 'jane-toggle-cell', className: 'extra-cell' }}
            />,
        );

        const toggle = screen.getByRole('button');
        const toggleCell = screen.getByRole('cell', { name: 'More info about Jane Doe' });

        expect(toggle).toHaveAttribute('id', 'jane-toggle');
        expect(toggle).toHaveClass(buttonCss.button, 'extra-button');
        expect(toggleCell).toHaveAttribute('id', 'jane-toggle-cell');
        expect(toggleCell).toHaveClass(css.cell, 'extra-cell');
    });

    it('builds buttonAttributes and buttonCellAttributes from the row when given functions', () => {
        render(
            <JaneToggleCell
                buttonAttributes={({ row }) => ({ id: `toggle-${row.id}` })}
                buttonCellAttributes={({ rowIndex }) => ({
                    id: `toggle-cell-${rowIndex}`,
                    className: ({ row }) => `person-${row.id}`,
                })}
            />,
        );

        const toggle = screen.getByRole('button');
        const toggleCell = screen.getByRole('cell', { name: 'More info about Jane Doe' });

        expect(toggle).toHaveAttribute('id', 'toggle-1');
        expect(toggleCell).toHaveAttribute('id', 'toggle-cell-3');
        expect(toggleCell).toHaveClass(css.cell, 'person-1');
    });
});
