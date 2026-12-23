import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SrOnlyHeadCell } from './SrOnlyHeadCell';

describe('SrOnlyHeadCell', () => {
    it('heads its column with a label for screen readers only', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <SrOnlyHeadCell label="Details" />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader', { name: 'Details' });
        const label = screen.getByText('Details');

        expect(header).toHaveAttribute('role', 'columnheader');
        expect(label).toHaveClass('sr-only');
    });
});
