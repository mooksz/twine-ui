// Generated from HeadRow.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { HeadRow } from './HeadRow';

type Person = { id: number; name: string; age: number };

describe('HeadRow', () => {
    it('renders a header per column', () => {
        render(
            <table>
                <thead>
                    <HeadRow<Person>
                        rows={[]}
                        columns={[
                            { header: 'Name', renderer: ({ row }) => row.name },
                            { header: 'Age', renderer: ({ row }) => row.age },
                        ]}
                    />
                </thead>
            </table>,
        );

        const row = screen.getByRole('row', { name: 'Name Age' });

        expect(row).toBeInTheDocument();
    });

    it('heads the columns of the collapsible buttons and the row links by default', () => {
        render(
            <table>
                <thead>
                    <HeadRow<Person>
                        rows={[]}
                        columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
                        collapsibleRowConfig={{ renderer: ({ row }) => row.age }}
                        rowActionConfig={{ linkAttributes: { href: '/' } }}
                    />
                </thead>
            </table>,
        );

        const row = screen.getByRole('row', { name: 'Name More info View' });

        expect(row).toBeInTheDocument();
    });

    it('passes the headerCellAttributes of collapsibleRow and rowAction on to their headers', () => {
        render(
            <table>
                <thead>
                    <HeadRow<Person>
                        rows={[]}
                        columns={[{ header: 'Name', renderer: ({ row }) => row.name }]}
                        collapsibleRowConfig={{
                            renderer: ({ row }) => row.age,
                            headerCellAttributes: { id: 'more-info-header' },
                        }}
                        rowActionConfig={{
                            linkAttributes: { href: '/' },
                            headerCellAttributes: { id: 'view-header' },
                        }}
                    />
                </thead>
            </table>,
        );

        const collapsibleHeader = screen.getByRole('columnheader', { name: 'More info' });
        const rowActionHeader = screen.getByRole('columnheader', { name: 'View' });

        expect(collapsibleHeader).toHaveAttribute('id', 'more-info-header');
        expect(rowActionHeader).toHaveAttribute('id', 'view-header');
    });
});
