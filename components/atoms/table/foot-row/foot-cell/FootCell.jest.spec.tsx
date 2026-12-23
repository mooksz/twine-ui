// Generated from FootCell.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { FootCell } from './FootCell';
import css from './FootCell.module.scss';

describe('FootCell', () => {
    it('builds its content from the number of columns when given a function', () => {
        render(
            <table>
                <tfoot>
                    <tr>
                        <FootCell
                            columnCount={4}
                            footerCell={{ renderer: ({ columnCount }) => `${columnCount} columns` }}
                        />
                    </tr>
                </tfoot>
            </table>,
        );

        const cell = screen.getByRole('cell', { name: '4 columns' });

        expect(cell).toBeInTheDocument();
    });

    it("keeps its own class next to the cellAttributes' className", () => {
        render(
            <table>
                <tfoot>
                    <tr>
                        <FootCell
                            columnCount={4}
                            footerCell={{
                                renderer: 'Average',
                                cellAttributes: { id: 'average', className: 'extra' },
                            }}
                        />
                    </tr>
                </tfoot>
            </table>,
        );

        const cell = screen.getByRole('cell', { name: 'Average' });

        expect(cell).toHaveAttribute('id', 'average');
        expect(cell).toHaveClass(css.cell, 'extra');
    });
});
