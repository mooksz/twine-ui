// Generated from BodyRow.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { BodyRow } from './BodyRow';
import css from './BodyRow.module.scss';

type Person = { id: number; name: string; age: number };

const JANE: Person = { id: 1, name: 'Jane Doe', age: 34 };

const JOHN: Person = { id: 2, name: 'John Smith', age: 27 };

describe('BodyRow', () => {
    it('renders a cell per column', () => {
        render(
            <table>
                <tbody>
                    <BodyRow
                        row={JANE}
                        rowIndex={0}
                        columns={[
                            { label: 'Name', cellRenderer: person => person.name },
                            { label: 'Age', cellRenderer: person => person.age },
                        ]}
                    />
                </tbody>
            </table>,
        );

        const row = screen.getByRole('row', { name: 'Jane Doe 34' });

        expect(row).toBeInTheDocument();
    });

    it('passes rowAttributes on to the row', () => {
        render(
            <table>
                <tbody>
                    <BodyRow
                        row={JANE}
                        rowIndex={0}
                        rowAttributes={{ 'aria-describedby': 'people-help' }}
                        columns={[{ label: 'Name', cellRenderer: person => person.name }]}
                    />
                </tbody>
            </table>,
        );

        const row = screen.getByRole('row');

        expect(row).toHaveAttribute('aria-describedby', 'people-help');
    });

    it('builds rowAttributes from the row and its index when given a function', () => {
        render(
            <table>
                <tbody>
                    <BodyRow
                        row={JOHN}
                        rowIndex={1}
                        rowAttributes={(person, rowIndex) => ({ id: `person-${person.id}-${rowIndex}` })}
                        columns={[{ label: 'Name', cellRenderer: person => person.name }]}
                    />
                </tbody>
            </table>,
        );

        const row = screen.getByRole('row');

        expect(row).toHaveAttribute('id', 'person-2-1');
    });

    it("keeps its own class next to rowAttributes' className", () => {
        render(
            <table>
                <tbody>
                    <BodyRow
                        row={JANE}
                        rowIndex={0}
                        rowAttributes={{ className: 'highlighted' }}
                        columns={[{ label: 'Name', cellRenderer: person => person.name }]}
                    />
                </tbody>
            </table>,
        );

        const row = screen.getByRole('row');

        expect(row).toHaveClass(css.row, 'highlighted');
    });

    it("builds rowAttributes' className from the row when given a function", () => {
        render(
            <table>
                <tbody>
                    <BodyRow
                        row={JANE}
                        rowIndex={0}
                        rowAttributes={{ className: ({ row }) => (row.age > 30 ? 'senior' : undefined) }}
                        columns={[{ label: 'Name', cellRenderer: person => person.name }]}
                    />
                </tbody>
            </table>,
        );

        const row = screen.getByRole('row');

        expect(row).toHaveClass(css.row, 'senior');
    });

    it('takes the className from rowAttributes given as a function', () => {
        render(
            <table>
                <tbody>
                    <BodyRow
                        row={JOHN}
                        rowIndex={1}
                        rowAttributes={person => ({ className: person.age > 30 ? 'senior' : 'junior' })}
                        columns={[{ label: 'Name', cellRenderer: person => person.name }]}
                    />
                </tbody>
            </table>,
        );

        const row = screen.getByRole('row');

        expect(row).toHaveClass(css.row, 'junior');
    });
});
