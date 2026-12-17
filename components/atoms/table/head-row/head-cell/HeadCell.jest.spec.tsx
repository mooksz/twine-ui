// Generated from HeadCell.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen, within } from '@testing-library/react';
import { HeadCell } from './HeadCell';
import css from './HeadCell.module.scss';

type Person = { id: number; name: string };

describe('HeadCell', () => {
    it('heads its column with the label', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person> column={{ label: 'Name', cellRenderer: person => person.name }} />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader', { name: 'Name' });

        expect(header).toHaveAttribute('scope', 'col');
    });

    it('hides the label visually, keeping it for screen readers', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{ label: 'Name', labelSrOnly: true, cellRenderer: person => person.name }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader', { name: 'Name' });
        const label = within(header).getByText('Name');

        expect(label).toHaveClass('sr-only');
    });

    it("passes the column's headerCellAttributes on to the header", () => {
        render(
            <table>
                <thead>
                    <tr>
                        <HeadCell<Person>
                            column={{
                                label: 'Name',
                                headerCellAttributes: { id: 'name-header', className: 'name' },
                                cellRenderer: person => person.name,
                            }}
                        />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader');

        expect(header).toHaveAttribute('id', 'name-header');
        expect(header).toHaveClass(css.cell, 'name');
    });
});
