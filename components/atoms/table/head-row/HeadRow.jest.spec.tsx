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
                            { label: 'Name', cellRenderer: ({ row }) => row.name },
                            { label: 'Age', cellRenderer: ({ row }) => row.age },
                        ]}
                    />
                </thead>
            </table>,
        );

        const row = screen.getByRole('row', { name: 'Name Age' });

        expect(row).toBeInTheDocument();
    });
});
