import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RowActionHeadCell } from './RowActionHeadCell';

describe('RowActionHeadCell', () => {
    it('heads its column with a label for screen readers only', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <RowActionHeadCell />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader', { name: 'View' });
        const label = screen.getByText('View');

        expect(header).toHaveAttribute('role', 'columnheader');
        expect(label).toHaveClass('sr-only');
    });
});
