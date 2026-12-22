// Generated from RowActionCell.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import type { Route } from 'next';
import type { TableRowActionConfig } from '../../types/table-row-action-config';
import { RowActionCell } from './RowActionCell';
import css from './RowActionCell.module.scss';

type Person = { id: number; name: string };

const JANE: Person = { id: 1, name: 'Jane Doe' };

function JaneRowActionCell(props: Readonly<TableRowActionConfig<Person>>) {
    return (
        <table>
            <tbody>
                <tr>
                    <td id="jane-name">Jane Doe</td>
                    <RowActionCell row={JANE} rowIndex={3} rowNameIds="jane-name" rowActionConfig={props} />
                </tr>
            </tbody>
        </table>
    );
}

describe('RowActionCell', () => {
    beforeEach(() => {
        jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: 'https://example.com' });
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('renders a link by default, with its label and linkAttributes', () => {
        render(<JaneRowActionCell label="Open the profile of" linkAttributes={{ href: '/', id: 'jane-link' }} />);

        const link = screen.getByRole('link', { name: 'Open the profile of Jane Doe' });

        expect(link).toHaveAttribute('id', 'jane-link');
    });

    it('renders a button for the type "button", with its label and buttonAttributes', () => {
        render(<JaneRowActionCell type="button" buttonAttributes={{ id: 'jane-button' }} />);

        const button = screen.getByRole('button', { name: 'View Jane Doe' });
        const link = screen.queryByRole('link');

        expect(button).toHaveAttribute('id', 'jane-button');
        expect(link).not.toBeInTheDocument();
    });

    it('passes cellAttributes on to the cell', () => {
        render(
            <JaneRowActionCell
                linkAttributes={{ href: '/' }}
                cellAttributes={{ id: 'jane-link-cell', className: 'extra-cell' }}
            />,
        );

        const [, linkCell] = screen.getAllByRole('cell');

        expect(linkCell).toHaveAttribute('id', 'jane-link-cell');
        expect(linkCell).toHaveClass(css.cell, 'extra-cell');
    });

    it('builds linkAttributes and cellAttributes from the row when given functions', () => {
        render(
            <JaneRowActionCell
                linkAttributes={({ row }) => ({ href: `/people/${row.id}` as Route })}
                cellAttributes={({ rowIndex }) => ({
                    id: `link-cell-${rowIndex}`,
                    className: ({ row }) => `person-${row.id}`,
                })}
            />,
        );

        const link = screen.getByRole('link');
        const [, linkCell] = screen.getAllByRole('cell');

        expect(link).toHaveAttribute('href', '/people/1');
        expect(linkCell).toHaveAttribute('id', 'link-cell-3');
        expect(linkCell).toHaveClass(css.cell, 'person-1');
    });

    it('builds buttonAttributes from the row when given a function', () => {
        render(<JaneRowActionCell type="button" buttonAttributes={({ row }) => ({ id: `button-${row.id}` })} />);

        const button = screen.getByRole('button');

        expect(button).toHaveAttribute('id', 'button-1');
    });
});
