// Generated from CollapsibleButtonCell.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { CollapsibleRowsProvider } from '../../collapsible-rows-provider/CollapsibleRowsProvider';
import type { TableCollapsibleRowConfig } from '../../types/table-collapsible-row-config';
import { CollapsibleButtonCell } from './CollapsibleButtonCell';
import css from './CollapsibleButtonCell.module.scss';
import buttonCss from './collapsible-button/CollapsibleButton.module.scss';

type Person = { id: number; name: string };

const JANE: Person = { id: 1, name: 'Jane Doe' };

function JaneCollapsibleButtonCell(props: Readonly<Partial<TableCollapsibleRowConfig<Person>>>) {
    const { label, buttonAttributes, buttonCellAttributes } = props;

    return (
        <CollapsibleRowsProvider>
            <table>
                <tbody>
                    <tr>
                        <td id="jane-name">Jane Doe</td>
                        <CollapsibleButtonCell
                            row={JANE}
                            rowIndex={3}
                            rowKey="1"
                            rowNameIds="jane-name"
                            collapsibleRowId="jane-collapsible-row"
                            collapsibleRowConfig={{
                                renderer: ({ row }) => row.name,
                                label,
                                buttonAttributes,
                                buttonCellAttributes,
                            }}
                        />
                    </tr>
                </tbody>
            </table>
        </CollapsibleRowsProvider>
    );
}

describe('CollapsibleButtonCell', () => {
    it('names the button by its label plus the elements that name the row', () => {
        render(<JaneCollapsibleButtonCell label="Contact details of" />);

        const button = screen.getByRole('button', { name: 'Contact details of Jane Doe' });

        expect(button).toBeInTheDocument();
    });

    it('passes buttonAttributes on to the button and buttonCellAttributes on to its cell', () => {
        render(
            <JaneCollapsibleButtonCell
                buttonAttributes={{ id: 'jane-button', className: 'extra-button' }}
                buttonCellAttributes={{ id: 'jane-button-cell', className: 'extra-cell' }}
            />,
        );

        const button = screen.getByRole('button');
        const buttonCell = screen.getByRole('cell', { name: 'More info about Jane Doe' });

        expect(button).toHaveAttribute('id', 'jane-button');
        expect(button).toHaveClass(buttonCss.button, 'extra-button');
        expect(buttonCell).toHaveAttribute('id', 'jane-button-cell');
        expect(buttonCell).toHaveClass(css.cell, 'extra-cell');
    });

    it("takes a className function of the button's state, next to its own class", () => {
        render(
            <JaneCollapsibleButtonCell
                buttonAttributes={{ disabled: true, className: ({ disabled }) => (disabled ? 'off' : 'on') }}
            />,
        );

        const button = screen.getByRole('button');

        expect(button).toHaveClass(buttonCss.button, 'off');
    });

    it('builds buttonAttributes and buttonCellAttributes from the row when given functions', () => {
        render(
            <JaneCollapsibleButtonCell
                buttonAttributes={({ row }) => ({ id: `button-${row.id}` })}
                buttonCellAttributes={({ rowIndex }) => ({
                    id: `button-cell-${rowIndex}`,
                    className: ({ row }) => `person-${row.id}`,
                })}
            />,
        );

        const button = screen.getByRole('button');
        const buttonCell = screen.getByRole('cell', { name: 'More info about Jane Doe' });

        expect(button).toHaveAttribute('id', 'button-1');
        expect(buttonCell).toHaveAttribute('id', 'button-cell-3');
        expect(buttonCell).toHaveClass(css.cell, 'person-1');
    });
});
