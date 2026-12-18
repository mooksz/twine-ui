// Generated from EmptyRow.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { EmptyRow } from './EmptyRow';

describe('EmptyRow', () => {
    it('shows its content in one cell spanning every column', () => {
        render(
            <table>
                <tbody>
                    <EmptyRow columnCount={3}>Nobody here yet.</EmptyRow>
                </tbody>
            </table>,
        );

        const cell = screen.getByRole('cell', { name: 'Nobody here yet.' });

        expect(cell).toHaveAttribute('colspan', '3');
    });
});
