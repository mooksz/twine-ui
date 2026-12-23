// Generated from FootRow.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { FootRow } from './FootRow';
import css from './FootRow.module.scss';

describe('FootRow', () => {
    it("keeps its own class next to the rowAttributes' className", () => {
        render(
            <table>
                <tfoot>
                    <FootRow
                        columnCount={4}
                        footerRow={{
                            rowAttributes: { id: 'average', className: 'extra' },
                            cells: [{ renderer: 'Average' }],
                        }}
                    />
                </tfoot>
            </table>,
        );

        const row = screen.getByRole('row');

        expect(row).toHaveAttribute('id', 'average');
        expect(row).toHaveClass(css.row, 'extra');
    });
});
