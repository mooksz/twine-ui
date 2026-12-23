import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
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
