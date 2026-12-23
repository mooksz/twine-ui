// Generated from SrOnlyHeadCell.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { SrOnlyHeadCell } from './SrOnlyHeadCell';
import css from './SrOnlyHeadCell.module.scss';

describe('SrOnlyHeadCell', () => {
    it('heads its column with a header text for screen readers only', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <SrOnlyHeadCell header="Details" />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader', { name: 'Details' });
        const headerText = screen.getByText('Details');

        expect(header).toHaveAttribute('role', 'columnheader');
        expect(headerText).toHaveClass('sr-only');
    });

    it('passes its attributes on to the header, next to its own class', () => {
        render(
            <table>
                <thead>
                    <tr>
                        <SrOnlyHeadCell header="Details" attributes={{ id: 'details-header', className: 'extra' }} />
                    </tr>
                </thead>
            </table>,
        );

        const header = screen.getByRole('columnheader');

        expect(header).toHaveAttribute('id', 'details-header');
        expect(header).toHaveClass(css.cell, 'extra');
    });
});
