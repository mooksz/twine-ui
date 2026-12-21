// Generated from CollapsibleRow.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { CollapsibleRowsContext } from '../../collapsible-rows-provider/collapsible-rows-context';
import { CollapsibleRow } from './CollapsibleRow';
import css from './CollapsibleRow.module.scss';

describe('CollapsibleRow', () => {
    it.each([
        { title: 'shows when its key is open', openRowKeys: ['1'], isHidden: false },
        { title: 'is hidden when only another key is open', openRowKeys: ['2'], isHidden: true },
    ])('$title', ({ openRowKeys, isHidden }) => {
        render(
            <CollapsibleRowsContext value={{ openRowKeys, toggleRow: jest.fn() }}>
                <table>
                    <tbody>
                        <CollapsibleRow rowKey="1">
                            <td>Likes tea.</td>
                        </CollapsibleRow>
                    </tbody>
                </table>
            </CollapsibleRowsContext>,
        );

        const row = screen.getByRole('row', { hidden: true });

        expect(row.hidden).toBe(isHidden);
    });

    it('passes attributes on to the row', () => {
        render(
            <CollapsibleRowsContext value={{ openRowKeys: ['1'], toggleRow: jest.fn() }}>
                <table>
                    <tbody>
                        <CollapsibleRow rowKey="1" id="jane-collapsible-row" className="extra-row">
                            <td>Likes tea.</td>
                        </CollapsibleRow>
                    </tbody>
                </table>
            </CollapsibleRowsContext>,
        );

        const row = screen.getByRole('row');

        expect(row).toHaveAttribute('id', 'jane-collapsible-row');
        expect(row).toHaveClass(css.row, 'extra-row');
    });
});
