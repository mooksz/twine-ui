// Generated from BodyRow.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { BodyRow } from './BodyRow';
import css from './BodyRow.module.scss';

type Person = { id: number; name: string; age: number };

const JANE: Person = { id: 1, name: 'Jane Doe', age: 34 };

const JOHN: Person = { id: 2, name: 'John Smith', age: 27 };

describe('BodyRow', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('renders a cell per column', () => {
        render(
            <table>
                <tbody>
                    <BodyRow
                        row={JANE}
                        rowIndex={0}
                        rowKey="1"
                        columnCount={1}
                        columns={[
                            { label: 'Name', cellRenderer: ({ row }) => row.name },
                            { label: 'Age', cellRenderer: ({ row }) => row.age },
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
                        rowKey="1"
                        columnCount={1}
                        rowAttributes={{ 'aria-describedby': 'people-help' }}
                        columns={[{ label: 'Name', cellRenderer: ({ row }) => row.name }]}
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
                        rowKey="1"
                        columnCount={1}
                        rowAttributes={({ row, rowIndex }) => ({ id: `person-${row.id}-${rowIndex}` })}
                        columns={[{ label: 'Name', cellRenderer: ({ row }) => row.name }]}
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
                        rowKey="1"
                        columnCount={1}
                        rowAttributes={{ className: 'highlighted' }}
                        columns={[{ label: 'Name', cellRenderer: ({ row }) => row.name }]}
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
                        rowKey="1"
                        columnCount={1}
                        rowAttributes={{ className: ({ row }) => (row.age > 30 ? 'senior' : undefined) }}
                        columns={[{ label: 'Name', cellRenderer: ({ row }) => row.name }]}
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
                        rowKey="1"
                        columnCount={1}
                        rowAttributes={({ row }) => ({ className: row.age > 30 ? 'senior' : 'junior' })}
                        columns={[{ label: 'Name', cellRenderer: ({ row }) => row.name }]}
                    />
                </tbody>
            </table>,
        );

        const row = screen.getByRole('row');

        expect(row).toHaveClass(css.row, 'junior');
    });

    it("is named by the rowName column's cell, which heads the row", () => {
        render(
            <table>
                <tbody>
                    <BodyRow
                        row={JANE}
                        rowIndex={0}
                        rowKey="1"
                        columnCount={1}
                        rowName="Name"
                        columns={[
                            { label: 'Name', cellRenderer: ({ row }) => row.name },
                            { label: 'Age', cellRenderer: ({ row }) => row.age },
                        ]}
                    />
                </tbody>
            </table>,
        );

        const row = screen.getByRole('row', { name: 'Jane Doe' });
        const nameHeader = screen.getByRole('rowheader', { name: 'Jane Doe' });
        const ageCell = screen.getByRole('cell', { name: '34' });

        expect(row).toBeInTheDocument();
        expect(nameHeader).toBeInTheDocument();
        expect(ageCell).toBeInTheDocument();
    });

    it('is named by its cells without the omitFromRowName columns when there is no rowName', () => {
        render(
            <table>
                <tbody>
                    <BodyRow
                        row={JANE}
                        rowIndex={0}
                        rowKey="1"
                        columnCount={1}
                        columns={[
                            { label: 'Name', cellRenderer: ({ row }) => row.name },
                            { label: 'Age', cellRenderer: ({ row }) => row.age },
                            {
                                label: 'Actions',
                                omitFromRowName: true,
                                cellRenderer: () => <button type="button">Edit</button>,
                            },
                        ]}
                    />
                </tbody>
            </table>,
        );

        const row = screen.getByRole('row', { name: 'Jane Doe 34' });

        expect(row).toBeInTheDocument();
    });

    it("is named by a cell with its own id from the column's cellAttributes", () => {
        render(
            <table>
                <tbody>
                    <BodyRow
                        row={JANE}
                        rowIndex={0}
                        rowKey="1"
                        columnCount={1}
                        rowName="Name"
                        columns={[
                            {
                                label: 'Name',
                                cellAttributes: ({ row }) => ({ id: `name-${row.id}` }),
                                cellRenderer: ({ row }) => row.name,
                            },
                            { label: 'Age', cellRenderer: ({ row }) => row.age },
                        ]}
                    />
                </tbody>
            </table>,
        );

        const row = screen.getByRole('row', { name: 'Jane Doe' });
        const nameHeader = screen.getByRole('rowheader');

        expect(row).toBeInTheDocument();
        expect(nameHeader).toHaveAttribute('id', 'name-1');
    });

    it("is named by its cell when the column's cellAttributes give an undefined id", () => {
        render(
            <table>
                <tbody>
                    <BodyRow
                        row={JANE}
                        rowIndex={0}
                        rowKey="1"
                        columnCount={1}
                        rowName="Name"
                        columns={[
                            {
                                label: 'Name',
                                cellAttributes: { id: undefined },
                                cellRenderer: ({ row }) => row.name,
                            },
                            { label: 'Age', cellRenderer: ({ row }) => row.age },
                        ]}
                    />
                </tbody>
            </table>,
        );

        const row = screen.getByRole('row', { name: 'Jane Doe' });

        expect(row).toBeInTheDocument();
    });

    it("is named by rowAttributes' aria-label instead of its cells", () => {
        render(
            <table>
                <tbody>
                    <BodyRow
                        row={JANE}
                        rowIndex={0}
                        rowKey="1"
                        columnCount={1}
                        rowName="Name"
                        rowAttributes={({ row }) => ({ 'aria-label': `Team lead ${row.name}` })}
                        columns={[{ label: 'Name', cellRenderer: ({ row }) => row.name }]}
                    />
                </tbody>
            </table>,
        );

        const row = screen.getByRole('row', { name: 'Team lead Jane Doe' });

        expect(row).toBeInTheDocument();
    });

    it('is named by its cells when rowAttributes give an undefined aria-labelledby', () => {
        render(
            <table>
                <tbody>
                    <BodyRow
                        row={JANE}
                        rowIndex={0}
                        rowKey="1"
                        columnCount={1}
                        rowName="Name"
                        rowAttributes={{ 'aria-labelledby': undefined }}
                        columns={[
                            { label: 'Name', cellRenderer: ({ row }) => row.name },
                            { label: 'Age', cellRenderer: ({ row }) => row.age },
                        ]}
                    />
                </tbody>
            </table>,
        );

        const row = screen.getByRole('row');

        expect(row).toHaveAccessibleName('Jane Doe');
    });

    it.each([
        { title: 'aria-label', rowAttributes: { 'aria-label': 'Team lead Jane' }, name: 'Select Team lead Jane' },
        { title: 'aria-labelledby', rowAttributes: { 'aria-labelledby': 'jane-age' }, name: 'Select 34' },
    ])("names its checkbox by rowAttributes' $title instead of its cells", ({ rowAttributes, name }) => {
        render(
            <table>
                <tbody>
                    <BodyRow
                        row={JANE}
                        rowIndex={0}
                        rowKey="1"
                        columnCount={1}
                        rowName="Name"
                        rowAttributes={rowAttributes}
                        selectableConfig={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn() }}
                        columns={[
                            { label: 'Name', cellRenderer: ({ row }) => row.name },
                            {
                                label: 'Age',
                                cellAttributes: { id: 'jane-age' },
                                cellRenderer: ({ row }) => row.age,
                            },
                        ]}
                    />
                </tbody>
            </table>,
        );

        const checkbox = screen.getByRole('checkbox', { name });

        expect(checkbox).toBeInTheDocument();
    });

    it.each([
        {
            title: 'with rowActionConfig',
            rowActionConfig: { linkAttributes: { href: '/' } } as const,
            isClickable: true,
        },
        { title: 'without rowActionConfig', rowActionConfig: undefined, isClickable: false },
    ])('holds the click area of its link: $isClickable $title', ({ rowActionConfig, isClickable }) => {
        jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: 'https://example.com' });

        render(
            <table>
                <tbody>
                    <BodyRow
                        row={JANE}
                        rowIndex={0}
                        rowKey="1"
                        columnCount={2}
                        rowActionConfig={rowActionConfig}
                        columns={[{ label: 'Name', cellRenderer: ({ row }) => row.name }]}
                    />
                </tbody>
            </table>,
        );

        const row = screen.getByRole('row');

        expect(row.classList.contains(css.clickable)).toBe(isClickable);
    });
});
