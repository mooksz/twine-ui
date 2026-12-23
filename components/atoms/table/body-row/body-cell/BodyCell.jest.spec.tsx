// Generated from BodyCell.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { BodyCell } from './BodyCell';
import css from './BodyCell.module.scss';

type Person = { id: number; name: string; age: number };

const JANE: Person = { id: 1, name: 'Jane Doe', age: 34 };

const JOHN: Person = { id: 2, name: 'John Smith', age: 27 };

describe('BodyCell', () => {
    it('renders the cell from the row and its index', () => {
        render(
            <table>
                <tbody>
                    <tr>
                        <BodyCell
                            row={JOHN}
                            rowIndex={1}
                            column={{
                                label: 'Name',
                                renderer: ({ row, rowIndex }) => `${rowIndex}. ${row.name}`,
                            }}
                        />
                    </tr>
                </tbody>
            </table>,
        );

        const cell = screen.getByRole('cell', { name: '1. John Smith' });

        expect(cell).toBeInTheDocument();
    });

    it("passes the column's cellAttributes on to the cell", () => {
        render(
            <table>
                <tbody>
                    <tr>
                        <BodyCell
                            row={JANE}
                            rowIndex={0}
                            column={{
                                label: 'Name',
                                cellAttributes: { headers: 'name-header' },
                                renderer: ({ row }) => row.name,
                            }}
                        />
                    </tr>
                </tbody>
            </table>,
        );

        const cell = screen.getByRole('cell');

        expect(cell).toHaveAttribute('headers', 'name-header');
    });

    it("builds the column's cellAttributes from the row and its index when given a function", () => {
        render(
            <table>
                <tbody>
                    <tr>
                        <BodyCell
                            row={JOHN}
                            rowIndex={1}
                            column={{
                                label: 'Name',
                                cellAttributes: ({ row, rowIndex }) => ({ id: `name-${row.id}-${rowIndex}` }),
                                renderer: ({ row }) => row.name,
                            }}
                        />
                    </tr>
                </tbody>
            </table>,
        );

        const cell = screen.getByRole('cell');

        expect(cell).toHaveAttribute('id', 'name-2-1');
    });

    it("keeps its own class next to the column's cellAttributes' className", () => {
        render(
            <table>
                <tbody>
                    <tr>
                        <BodyCell
                            row={JANE}
                            rowIndex={0}
                            column={{
                                label: 'Name',
                                cellAttributes: { className: 'name' },
                                renderer: ({ row }) => row.name,
                            }}
                        />
                    </tr>
                </tbody>
            </table>,
        );

        const cell = screen.getByRole('cell');

        expect(cell).toHaveClass(css.cell, 'name');
    });

    it("builds the column's cellAttributes' className from the row when given a function", () => {
        render(
            <table>
                <tbody>
                    <tr>
                        <BodyCell
                            row={JANE}
                            rowIndex={0}
                            column={{
                                label: 'Age',
                                cellAttributes: { className: ({ row }) => (row.age > 30 ? 'senior' : undefined) },
                                renderer: ({ row }) => row.age,
                            }}
                        />
                    </tr>
                </tbody>
            </table>,
        );

        const cell = screen.getByRole('cell');

        expect(cell).toHaveClass(css.cell, 'senior');
    });

    it("takes the className from the column's cellAttributes given as a function", () => {
        render(
            <table>
                <tbody>
                    <tr>
                        <BodyCell
                            row={JOHN}
                            rowIndex={1}
                            column={{
                                label: 'Age',
                                cellAttributes: ({ row }) => ({ className: row.age > 30 ? 'senior' : 'junior' }),
                                renderer: ({ row }) => row.age,
                            }}
                        />
                    </tr>
                </tbody>
            </table>,
        );

        const cell = screen.getByRole('cell');

        expect(cell).toHaveClass(css.cell, 'junior');
    });

    it('heads its row with isRowHeader', () => {
        render(
            <table>
                <tbody>
                    <tr>
                        <BodyCell
                            row={JANE}
                            rowIndex={0}
                            isRowHeader
                            column={{ label: 'Name', renderer: ({ row }) => row.name }}
                        />
                    </tr>
                </tbody>
            </table>,
        );

        const header = screen.getByRole('rowheader', { name: 'Jane Doe' });

        expect(header).toHaveAttribute('scope', 'row');
    });

    it("carries its column's label, to show before the value when stacked", () => {
        render(
            <table>
                <tbody>
                    <tr>
                        <BodyCell row={JANE} rowIndex={0} column={{ label: 'Name', renderer: ({ row }) => row.name }} />
                    </tr>
                </tbody>
            </table>,
        );

        const cell = screen.getByRole('cell');

        expect(cell).toHaveAttribute('data-label', 'Name');
    });

    it('carries no label when the column only has one for screen readers', () => {
        render(
            <table>
                <tbody>
                    <tr>
                        <BodyCell
                            row={JANE}
                            rowIndex={0}
                            column={{ label: 'Name', labelSrOnly: true, renderer: ({ row }) => row.name }}
                        />
                    </tr>
                </tbody>
            </table>,
        );

        const cell = screen.getByRole('cell');

        expect(cell).not.toHaveAttribute('data-label');
    });

    it('renders content that does not depend on the row', () => {
        render(
            <table>
                <tbody>
                    <tr>
                        <BodyCell<Person>
                            row={JANE}
                            rowIndex={0}
                            column={{ label: 'Actions', renderer: <button type="button">Edit</button> }}
                        />
                    </tr>
                </tbody>
            </table>,
        );

        const button = screen.getByRole('button', { name: 'Edit' });

        expect(button).toBeInTheDocument();
    });
});
