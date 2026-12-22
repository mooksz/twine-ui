// Generated from RowActionCell.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

    it('names the link by its label plus the elements that name the row', () => {
        render(<JaneRowActionCell label="Open the profile of" linkAttributes={{ href: '/' }} />);

        const link = screen.getByRole('link', { name: 'Open the profile of Jane Doe' });

        expect(link).toBeInTheDocument();
    });

    it('passes linkAttributes on to the link and cellAttributes on to its cell', () => {
        render(
            <JaneRowActionCell
                linkAttributes={{ href: '/', id: 'jane-link', className: 'extra-link', target: '_blank' }}
                cellAttributes={{ id: 'jane-link-cell', className: 'extra-cell' }}
            />,
        );

        const link = screen.getByRole('link', { name: 'View Opens in a new tab. Jane Doe' });
        const [, linkCell] = screen.getAllByRole('cell');

        expect(link).toHaveAttribute('id', 'jane-link');
        expect(link).toHaveAttribute('target', '_blank');
        expect(link).toHaveClass(css.action, 'extra-link');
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

    it('renders a button with the same name for the type "button", and calls its onClick', async () => {
        const user = userEvent.setup();
        const onClick = jest.fn();

        render(
            <JaneRowActionCell
                type="button"
                buttonAttributes={{ id: 'jane-button', className: 'extra-button', onClick }}
            />,
        );

        const button = screen.getByRole('button', { name: 'View Jane Doe' });
        const link = screen.queryByRole('link');

        expect(link).not.toBeInTheDocument();
        expect(button).toHaveAttribute('id', 'jane-button');
        expect(button).toHaveClass(css.action, 'extra-button');

        await user.click(button);

        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("takes a className function of the button's state, next to its own class", () => {
        render(
            <JaneRowActionCell
                type="button"
                buttonAttributes={{ disabled: true, className: ({ disabled }) => (disabled ? 'off' : 'on') }}
            />,
        );

        const button = screen.getByRole('button');

        expect(button).toHaveClass(css.action, 'off');
    });

    it('builds buttonAttributes from the row when given a function', async () => {
        const user = userEvent.setup();
        const onOpen = jest.fn();

        render(<JaneRowActionCell type="button" buttonAttributes={({ row }) => ({ onClick: () => onOpen(row.id) })} />);

        const button = screen.getByRole('button');

        await user.click(button);

        expect(onOpen).toHaveBeenCalledWith(1);
    });
});
