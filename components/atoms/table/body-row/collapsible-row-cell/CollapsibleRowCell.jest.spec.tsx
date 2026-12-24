// Generated from CollapsibleRowCell.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { CollapsibleRowsProvider } from '../../collapsible-rows-provider/CollapsibleRowsProvider';
import type { TableCollapsibleRowConfig } from '../../types/table-collapsible-row-config';
import { CollapsibleRowCell } from './CollapsibleRowCell';
import css from './CollapsibleRowCell.module.scss';

type Person = { id: number; name: string };

const JANE: Person = { id: 1, name: 'Jane Doe' };

type JaneCollapsibleRowCellProps = {
    collapsibleRowConfig: TableCollapsibleRowConfig<Person>;
};

function JaneCollapsibleRowCell(props: Readonly<JaneCollapsibleRowCellProps>) {
    const { collapsibleRowConfig } = props;

    return (
        <table>
            <tbody>
                <tr>
                    <CollapsibleRowCell
                        row={JANE}
                        rowIndex={3}
                        rowKey="1"
                        columnCount={4}
                        collapsibleRowConfig={collapsibleRowConfig}
                    />
                </tr>
            </tbody>
        </table>
    );
}

describe('CollapsibleRowCell', () => {
    it('builds the content from the row, its index and the number of columns', () => {
        render(
            <JaneCollapsibleRowCell
                collapsibleRowConfig={{
                    renderer: ({ row, rowIndex, columnCount }) => `${row.name}, ${rowIndex}, ${columnCount}`,
                }}
            />,
        );

        const content = screen.getByText('Jane Doe, 3, 4');

        expect(content).toBeInTheDocument();
    });

    it('only has the class that removes the padding of a closed row with hiddenUntilFound', () => {
        const { rerender } = render(<JaneCollapsibleRowCell collapsibleRowConfig={{ renderer: 'Likes tea.' }} />, {
            wrapper: CollapsibleRowsProvider,
        });

        const cell = screen.getByRole('cell');

        expect(cell).not.toHaveClass(css['hidden-until-found']);

        rerender(<JaneCollapsibleRowCell collapsibleRowConfig={{ renderer: 'Likes tea.', hiddenUntilFound: true }} />);

        expect(cell).toHaveClass(css['hidden-until-found']);
    });

    it('passes cellAttributes on to the cell', () => {
        render(
            <JaneCollapsibleRowCell
                collapsibleRowConfig={{
                    renderer: ({ row }) => row.name,
                    cellAttributes: { id: 'jane-cell', className: 'extra-cell' },
                }}
            />,
        );

        const cell = screen.getByRole('cell');

        expect(cell).toHaveAttribute('id', 'jane-cell');
        expect(cell).toHaveClass(css.cell, 'extra-cell');
    });

    it('builds cellAttributes from the row when given a function', () => {
        render(
            <JaneCollapsibleRowCell
                collapsibleRowConfig={{
                    renderer: ({ row }) => row.name,
                    cellAttributes: ({ row }) => ({
                        id: `cell-${row.id}`,
                        className: ({ rowIndex }) => `index-${rowIndex}`,
                    }),
                }}
            />,
        );

        const cell = screen.getByRole('cell');

        expect(cell).toHaveAttribute('id', 'cell-1');
        expect(cell).toHaveClass(css.cell, 'index-3');
    });

    it('renders only the cells of the renderer with unwrap', () => {
        render(
            <JaneCollapsibleRowCell
                collapsibleRowConfig={{
                    unwrap: true,
                    renderer: ({ row, columnCount }) => (
                        <>
                            <td>{row.name}</td>
                            <td colSpan={columnCount - 1}>Likes tea.</td>
                        </>
                    ),
                }}
            />,
        );

        const cells = screen.getAllByRole('cell');
        const teaCell = screen.getByText('Likes tea.');

        expect(cells).toHaveLength(2);
        expect(teaCell).toHaveAttribute('colspan', '3');
    });

    it('renders content that does not depend on the row', () => {
        render(<JaneCollapsibleRowCell collapsibleRowConfig={{ renderer: 'Likes tea.' }} />);

        const cell = screen.getByRole('cell', { name: 'Likes tea.' });

        expect(cell).toBeInTheDocument();
    });
});
