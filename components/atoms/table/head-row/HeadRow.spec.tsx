import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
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
