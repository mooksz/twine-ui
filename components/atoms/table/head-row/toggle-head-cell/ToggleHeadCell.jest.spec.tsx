// Generated from ToggleHeadCell.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { ToggleHeadCell } from './ToggleHeadCell';

describe('ToggleHeadCell', () => {
    it('heads its column with a label for screen readers only', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <ToggleHeadCell />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader', { name: 'More info' });
        const label = screen.getByText('More info');

        expect(header).toHaveAttribute('role', 'columnheader');
        expect(label).toHaveClass('sr-only');
    });
});
