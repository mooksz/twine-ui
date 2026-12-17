import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EmptyRow } from './EmptyRow';

describe('EmptyRow', () => {
    it('shows the text in one cell spanning every column', () => {
        render(
            <table>
                <tbody>
                    <EmptyRow columnCount={3} text="Nobody here yet." />
                </tbody>
            </table>,
        );

        const cell = screen.getByRole('cell', { name: 'Nobody here yet.' });

        expect(cell).toHaveAttribute('colspan', '3');
    });
});
