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

    it('heads the columns of the collapsible buttons and the row links by default', () => {
        render(
            <table>
                <thead>
                    <HeadRow<Person>
                        rows={[]}
                        columns={[{ label: 'Name', cellRenderer: ({ row }) => row.name }]}
                        collapsibleRowConfig={{ renderer: ({ row }) => row.age }}
                        rowActionConfig={{ linkAttributes: { href: '/' } }}
                    />
                </thead>
            </table>,
        );

        const row = screen.getByRole('row', { name: 'Name More info View' });

        expect(row).toBeInTheDocument();
    });
});
