// Generated from Table.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen, within } from '@testing-library/react';
import { dictionary } from '@/dictionary/dictionary';
import { Table } from './Table';
import css from './Table.module.scss';

type Person = { id: number; name: string; age: number };

const PEOPLE: Person[] = [
    { id: 1, name: 'Jane Doe', age: 34 },
    { id: 2, name: 'John Smith', age: 27 },
];

const NOBODY: Person[] = [];

describe('Table', () => {
    it('renders a header per column and a cell per column in each row', () => {
        render(
            <Table
                caption="People"
                rows={PEOPLE}
                columns={[
                    { label: 'Name', cellRenderer: person => person.name },
                    { label: 'Age', cellRenderer: person => person.age },
                ]}
            />,
        );

        const nameHeader = screen.getByRole('columnheader', { name: 'Name' });
        const ageHeader = screen.getByRole('columnheader', { name: 'Age' });
        const janeRow = screen.getByRole('row', { name: 'Jane Doe 34' });
        const johnRow = screen.getByRole('row', { name: 'John Smith 27' });

        expect(nameHeader).toBeInTheDocument();
        expect(ageHeader).toBeInTheDocument();
        expect(janeRow).toBeInTheDocument();
        expect(johnRow).toBeInTheDocument();
    });

    it('hides a column label visually, keeping it for screen readers', () => {
        render(
            <Table
                caption="People"
                rows={PEOPLE}
                columns={[{ label: 'Name', labelSrOnly: true, cellRenderer: person => person.name }]}
            />,
        );

        const header = screen.getByRole('columnheader', { name: 'Name' });
        const label = within(header).getByText('Name');

        expect(label).toHaveClass('sr-only');
    });

    it('names the table by its caption, hidden visually by default', () => {
        render(
            <Table caption="People" rows={PEOPLE} columns={[{ label: 'Name', cellRenderer: person => person.name }]} />,
        );

        const table = screen.getByRole('table', { name: 'People' });
        const caption = within(table).getByText('People');

        expect(caption).toHaveClass('sr-only');
    });

    it('shows the caption with showCaption', () => {
        render(
            <Table
                caption="People"
                showCaption
                rows={PEOPLE}
                columns={[{ label: 'Name', cellRenderer: person => person.name }]}
            />,
        );

        const table = screen.getByRole('table', { name: 'People' });
        const caption = within(table).getByText('People');

        expect(caption).not.toHaveClass('sr-only');
    });

    it('shows one row spanning every column when there are no rows', () => {
        render(
            <Table
                caption="People"
                rows={NOBODY}
                columns={[
                    { label: 'Name', cellRenderer: person => person.name },
                    { label: 'Age', cellRenderer: person => person.age },
                ]}
            />,
        );

        const emptyCell = screen.getByRole('cell', { name: dictionary('table.noResults') });

        expect(emptyCell).toHaveAttribute('colspan', '2');
    });

    it('replaces the empty message with noDataText', () => {
        render(
            <Table
                caption="People"
                rows={NOBODY}
                noDataText="Nobody here yet."
                columns={[{ label: 'Name', cellRenderer: person => person.name }]}
            />,
        );

        const emptyCell = screen.getByRole('cell', { name: 'Nobody here yet.' });

        expect(emptyCell).toBeInTheDocument();
    });

    it('passes its other props on to the table', () => {
        render(
            <Table
                caption="People"
                id="people"
                rows={PEOPLE}
                columns={[{ label: 'Name', cellRenderer: person => person.name }]}
            />,
        );

        const table = screen.getByRole('table');

        expect(table).toHaveAttribute('id', 'people');
    });

    it('passes headAttributes on to the head and bodyAttributes on to the body', () => {
        render(
            <Table
                caption="People"
                headAttributes={{ id: 'people-head' }}
                bodyAttributes={{ id: 'people-body' }}
                rows={PEOPLE}
                columns={[{ label: 'Name', cellRenderer: person => person.name }]}
            />,
        );

        const head = screen.getByRole('row', { name: 'Name' }).parentElement;
        const body = screen.getByRole('row', { name: 'Jane Doe' }).parentElement;

        expect(head).toHaveAttribute('id', 'people-head');
        expect(body).toHaveAttribute('id', 'people-body');
    });

    it('passes rowAttributes on to every row', () => {
        render(
            <Table
                caption="People"
                rowAttributes={{ 'aria-describedby': 'people-help' }}
                rows={PEOPLE}
                columns={[{ label: 'Name', cellRenderer: person => person.name }]}
            />,
        );

        const firstRow = screen.getByRole('row', { name: 'Jane Doe' });
        const secondRow = screen.getByRole('row', { name: 'John Smith' });

        expect(firstRow).toHaveAttribute('aria-describedby', 'people-help');
        expect(secondRow).toHaveAttribute('aria-describedby', 'people-help');
    });

    it('builds rowAttributes per row when given a function', () => {
        render(
            <Table
                caption="People"
                rowAttributes={(person, rowIndex) => ({ id: `person-${person.id}-${rowIndex}` })}
                rows={PEOPLE}
                columns={[{ label: 'Name', cellRenderer: person => person.name }]}
            />,
        );

        const firstRow = screen.getByRole('row', { name: 'Jane Doe' });
        const secondRow = screen.getByRole('row', { name: 'John Smith' });

        expect(firstRow).toHaveAttribute('id', 'person-1-0');
        expect(secondRow).toHaveAttribute('id', 'person-2-1');
    });

    it('keeps its own class next to a className from rowAttributes as a function', () => {
        render(
            <Table
                caption="People"
                rowAttributes={person => ({ className: person.age > 30 ? 'senior' : undefined })}
                rows={PEOPLE}
                columns={[{ label: 'Name', cellRenderer: person => person.name }]}
            />,
        );

        const firstRow = screen.getByRole('row', { name: 'Jane Doe' });
        const secondRow = screen.getByRole('row', { name: 'John Smith' });

        expect(firstRow).toHaveClass(css.row, 'senior');
        expect(secondRow).not.toHaveClass('senior');
    });

    it("passes a column's headerCellAttributes on to its header", () => {
        render(
            <Table
                caption="People"
                rows={PEOPLE}
                columns={[
                    { label: 'Name', headerCellAttributes: { id: 'name-header' }, cellRenderer: person => person.name },
                ]}
            />,
        );

        const header = screen.getByRole('columnheader', { name: 'Name' });

        expect(header).toHaveAttribute('id', 'name-header');
    });

    it("passes a column's cellAttributes on to each of its cells", () => {
        render(
            <Table
                caption="People"
                rows={PEOPLE}
                columns={[
                    { label: 'Name', cellAttributes: { headers: 'name-header' }, cellRenderer: person => person.name },
                ]}
            />,
        );

        const firstCell = screen.getByRole('cell', { name: 'Jane Doe' });
        const secondCell = screen.getByRole('cell', { name: 'John Smith' });

        expect(firstCell).toHaveAttribute('headers', 'name-header');
        expect(secondCell).toHaveAttribute('headers', 'name-header');
    });

    it("builds a column's cellAttributes per row when given a function", () => {
        render(
            <Table
                caption="People"
                rows={PEOPLE}
                columns={[
                    {
                        label: 'Name',
                        cellAttributes: (person, rowIndex) => ({ id: `name-${person.id}-${rowIndex}` }),
                        cellRenderer: person => person.name,
                    },
                ]}
            />,
        );

        const firstCell = screen.getByRole('cell', { name: 'Jane Doe' });
        const secondCell = screen.getByRole('cell', { name: 'John Smith' });

        expect(firstCell).toHaveAttribute('id', 'name-1-0');
        expect(secondCell).toHaveAttribute('id', 'name-2-1');
    });

    it("keeps its own class next to a className from a column's cellAttributes as a function", () => {
        render(
            <Table
                caption="People"
                rows={PEOPLE}
                columns={[
                    {
                        label: 'Age',
                        cellAttributes: person => ({ className: person.age > 30 ? 'senior' : undefined }),
                        cellRenderer: person => person.age,
                    },
                ]}
            />,
        );

        const seniorCell = screen.getByRole('cell', { name: '34' });
        const juniorCell = screen.getByRole('cell', { name: '27' });

        expect(seniorCell).toHaveClass(css.cell, 'senior');
        expect(juniorCell).not.toHaveClass('senior');
    });

    it('keeps its own class next to a className', () => {
        render(
            <Table
                caption="People"
                className="extra"
                rows={PEOPLE}
                columns={[{ label: 'Name', cellRenderer: person => person.name }]}
            />,
        );

        const table = screen.getByRole('table');

        expect(table).toHaveClass(css.table, 'extra');
    });

    it("adds rowAttributes' className to every row", () => {
        render(
            <Table
                caption="People"
                rowAttributes={{ className: 'highlighted' }}
                rows={PEOPLE}
                columns={[{ label: 'Name', cellRenderer: person => person.name }]}
            />,
        );

        const firstRow = screen.getByRole('row', { name: 'Jane Doe' });
        const secondRow = screen.getByRole('row', { name: 'John Smith' });

        expect(firstRow).toHaveClass(css.row, 'highlighted');
        expect(secondRow).toHaveClass(css.row, 'highlighted');
    });

    it("builds rowAttributes' className per row when given a function", () => {
        render(
            <Table
                caption="People"
                rowAttributes={{ className: person => (person.age > 30 ? 'senior' : undefined) }}
                rows={PEOPLE}
                columns={[{ label: 'Name', cellRenderer: person => person.name }]}
            />,
        );

        const firstRow = screen.getByRole('row', { name: 'Jane Doe' });
        const secondRow = screen.getByRole('row', { name: 'John Smith' });

        expect(firstRow).toHaveClass('senior');
        expect(secondRow).not.toHaveClass('senior');
    });

    it("adds a column's cellAttributes' className to each of its cells", () => {
        render(
            <Table
                caption="People"
                rows={PEOPLE}
                columns={[
                    { label: 'Name', cellAttributes: { className: 'name' }, cellRenderer: person => person.name },
                ]}
            />,
        );

        const firstCell = screen.getByRole('cell', { name: 'Jane Doe' });
        const secondCell = screen.getByRole('cell', { name: 'John Smith' });

        expect(firstCell).toHaveClass(css.cell, 'name');
        expect(secondCell).toHaveClass(css.cell, 'name');
    });

    it("builds a column's cellAttributes' className per row when given a function", () => {
        render(
            <Table
                caption="People"
                rows={PEOPLE}
                columns={[
                    {
                        label: 'Age',
                        cellAttributes: { className: person => (person.age > 30 ? 'senior' : undefined) },
                        cellRenderer: person => person.age,
                    },
                ]}
            />,
        );

        const seniorCell = screen.getByRole('cell', { name: '34' });
        const juniorCell = screen.getByRole('cell', { name: '27' });

        expect(seniorCell).toHaveClass('senior');
        expect(juniorCell).not.toHaveClass('senior');
    });

    it('passes wrapperAttributes on to the box the table scrolls in', () => {
        render(
            <Table
                caption="People"
                wrapperAttributes={{ id: 'people-wrapper' }}
                rows={PEOPLE}
                columns={[{ label: 'Name', cellRenderer: person => person.name }]}
            />,
        );

        const wrapper = screen.getByRole('table').parentElement;

        expect(wrapper).toHaveAttribute('id', 'people-wrapper');
    });
});
