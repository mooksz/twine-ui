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
                rowKey="id"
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

    it('names the table by its caption, hidden visually by default', () => {
        render(
            <Table
                caption="People"
                rowKey="id"
                rows={PEOPLE}
                columns={[{ label: 'Name', cellRenderer: person => person.name }]}
            />,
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
                rowKey="id"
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
                rowKey="id"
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
                rowKey="id"
                rows={NOBODY}
                noDataText="Nobody here yet."
                columns={[{ label: 'Name', cellRenderer: person => person.name }]}
            />,
        );

        const emptyCell = screen.getByRole('cell', { name: 'Nobody here yet.' });

        expect(emptyCell).toBeInTheDocument();
    });

    it('passes tableAttributes on to the table', () => {
        render(
            <Table
                caption="People"
                tableAttributes={{ id: 'people' }}
                rowKey="id"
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
                rowKey="id"
                rows={PEOPLE}
                columns={[{ label: 'Name', cellRenderer: person => person.name }]}
            />,
        );

        const head = screen.getByRole('row', { name: 'Name' }).parentElement;
        const body = screen.getByRole('row', { name: 'Jane Doe' }).parentElement;

        expect(head).toHaveAttribute('id', 'people-head');
        expect(body).toHaveAttribute('id', 'people-body');
    });

    it("keeps its own class next to tableAttributes' className", () => {
        render(
            <Table
                caption="People"
                tableAttributes={{ className: 'extra' }}
                rowKey="id"
                rows={PEOPLE}
                columns={[{ label: 'Name', cellRenderer: person => person.name }]}
            />,
        );

        const table = screen.getByRole('table');

        expect(table).toHaveClass(css.table, 'extra');
    });

    it('passes wrapperAttributes on to the box the table scrolls in', () => {
        render(
            <Table
                caption="People"
                wrapperAttributes={{ id: 'people-wrapper' }}
                rowKey="id"
                rows={PEOPLE}
                columns={[{ label: 'Name', cellRenderer: person => person.name }]}
            />,
        );

        const wrapper = screen.getByRole('table').parentElement;

        expect(wrapper).toHaveAttribute('id', 'people-wrapper');
    });

    it("keeps its own class next to wrapperAttributes' className", () => {
        render(
            <Table
                caption="People"
                wrapperAttributes={{ className: 'extra' }}
                rowKey="id"
                rows={PEOPLE}
                columns={[{ label: 'Name', cellRenderer: person => person.name }]}
            />,
        );

        const wrapper = screen.getByRole('table').parentElement;

        expect(wrapper).toHaveClass(css.wrapper, 'extra');
    });
});
