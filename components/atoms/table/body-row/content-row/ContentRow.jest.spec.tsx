// Generated from ContentRow.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { OpenRowsProvider } from '../../open-rows-provider/OpenRowsProvider';
import type { TableCollapsibleRowConfig } from '../../types/table-collapsible-row-config';
import { ContentRow } from './ContentRow';
import css from './ContentRow.module.scss';

type Person = { id: number; name: string };

const JANE: Person = { id: 1, name: 'Jane Doe' };

type JaneContentRowProps = {
    collapsibleRow: TableCollapsibleRowConfig<Person>;
};

function JaneContentRow(props: Readonly<JaneContentRowProps>) {
    const { collapsibleRow } = props;

    return (
        <OpenRowsProvider>
            <table>
                <tbody>
                    <ContentRow
                        id="jane-content"
                        row={JANE}
                        rowIndex={3}
                        rowKey="1"
                        columnCount={4}
                        collapsibleRow={collapsibleRow}
                    />
                </tbody>
            </table>
        </OpenRowsProvider>
    );
}

describe('ContentRow', () => {
    it('builds the content from the row, its index and the number of columns', () => {
        render(
            <JaneContentRow
                collapsibleRow={{
                    renderer: ({ row, rowIndex, columnCount }) => `${row.name}, ${rowIndex}, ${columnCount}`,
                }}
            />,
        );

        const content = screen.getByText('Jane Doe, 3, 4');

        expect(content).toBeInTheDocument();
    });

    it('passes rowAttributes on to the row and cellAttributes on to its cell', () => {
        render(
            <JaneContentRow
                collapsibleRow={{
                    renderer: ({ row }) => row.name,
                    rowAttributes: { 'aria-describedby': 'people-help', className: 'extra-row' },
                    cellAttributes: { id: 'jane-cell', className: 'extra-cell' },
                }}
            />,
        );

        const row = screen.getByRole('row', { hidden: true });
        const cell = screen.getByRole('cell', { hidden: true });

        expect(row).toHaveAttribute('aria-describedby', 'people-help');
        expect(row).toHaveClass(css.row, 'extra-row');
        expect(cell).toHaveAttribute('id', 'jane-cell');
        expect(cell).toHaveClass(css.cell, 'extra-cell');
    });

    it('builds rowAttributes and cellAttributes from the row when given functions', () => {
        render(
            <JaneContentRow
                collapsibleRow={{
                    renderer: ({ row }) => row.name,
                    rowAttributes: ({ rowIndex }) => ({
                        'aria-describedby': `help-${rowIndex}`,
                        className: ({ row }) => `person-${row.id}`,
                    }),
                    cellAttributes: ({ row }) => ({
                        id: `cell-${row.id}`,
                        className: ({ rowIndex }) => `index-${rowIndex}`,
                    }),
                }}
            />,
        );

        const row = screen.getByRole('row', { hidden: true });
        const cell = screen.getByRole('cell', { hidden: true });

        expect(row).toHaveAttribute('aria-describedby', 'help-3');
        expect(row).toHaveClass(css.row, 'person-1');
        expect(cell).toHaveAttribute('id', 'cell-1');
        expect(cell).toHaveClass(css.cell, 'index-3');
    });

    it('renders only the cells of the renderer with unwrap', () => {
        render(
            <JaneContentRow
                collapsibleRow={{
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

        const cells = screen.getAllByRole('cell', { hidden: true });
        const teaCell = screen.getByText('Likes tea.');

        expect(cells).toHaveLength(2);
        expect(teaCell).toHaveAttribute('colspan', '3');
    });
});
