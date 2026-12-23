// Generated from FootRow.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import type { TableColumn } from '../types/table-column';
import type { TableFooterRow } from '../types/table-footer-config';
import { FootRow } from './FootRow';
import css from './FootRow.module.scss';

type Person = { id: number; name: string; age: number };

const COLUMNS: TableColumn<Person>[] = [
    { label: 'Name', renderer: ({ row }) => row.name },
    { label: 'Age', renderer: ({ row }) => row.age },
    { label: 'Actions', labelSrOnly: true, renderer: 'Edit' },
];

type PeopleFootRowProps = {
    footerRow: TableFooterRow;
    isSelectable?: boolean;
};

function PeopleFootRow(props: Readonly<PeopleFootRowProps>) {
    const { footerRow, isSelectable } = props;

    return (
        <table>
            <tfoot>
                <FootRow columns={COLUMNS} columnCount={4} isSelectable={isSelectable} footerRow={footerRow} />
            </tfoot>
        </table>
    );
}

describe('FootRow', () => {
    it("labels a cell with its column's label, to show before the value when stacked", () => {
        render(<PeopleFootRow footerRow={{ cells: [{ renderer: '2 people' }, { renderer: '30.5' }] }} />);

        const nameCell = screen.getByRole('cell', { name: '2 people' });
        const ageCell = screen.getByRole('cell', { name: '30.5' });

        expect(nameCell).toHaveAttribute('data-label', 'Name');
        expect(ageCell).toHaveAttribute('data-label', 'Age');
    });

    it('labels the cell after a cell that spans several columns, which has no label itself', () => {
        render(
            <PeopleFootRow
                isSelectable
                footerRow={{ cells: [{ renderer: 'Average', cellAttributes: { colSpan: 2 } }, { renderer: '30.5' }] }}
            />,
        );

        const averageCell = screen.getByRole('cell', { name: 'Average' });
        const ageCell = screen.getByRole('cell', { name: '30.5' });

        expect(averageCell).not.toHaveAttribute('data-label');
        expect(ageCell).toHaveAttribute('data-label', 'Age');
    });

    it('carries no label under a column with one for screen readers only, or a column of the table itself', () => {
        render(
            <PeopleFootRow
                isSelectable
                footerRow={{
                    cells: [
                        { renderer: 'Checkbox column' },
                        { renderer: 'Total', cellAttributes: { colSpan: 2 } },
                        { renderer: 'Actions column' },
                    ],
                }}
            />,
        );

        const checkboxColumnCell = screen.getByRole('cell', { name: 'Checkbox column' });
        const actionsColumnCell = screen.getByRole('cell', { name: 'Actions column' });

        expect(checkboxColumnCell).not.toHaveAttribute('data-label');
        expect(actionsColumnCell).not.toHaveAttribute('data-label');
    });

    it("keeps its own class next to the rowAttributes' className", () => {
        render(
            <PeopleFootRow
                footerRow={{ rowAttributes: { id: 'average', className: 'extra' }, cells: [{ renderer: 'Average' }] }}
            />,
        );

        const row = screen.getByRole('row');

        expect(row).toHaveAttribute('id', 'average');
        expect(row).toHaveClass(css.row, 'extra');
    });
});
