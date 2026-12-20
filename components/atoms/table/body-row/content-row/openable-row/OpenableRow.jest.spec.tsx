// Generated from OpenableRow.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { OpenRowsContext } from '../../../open-rows-provider/open-rows-context';
import { OpenableRow } from './OpenableRow';

describe('OpenableRow', () => {
    it.each([
        { title: 'shows when its key is open', openRowKeys: ['1'], isHidden: false },
        { title: 'is hidden when only another key is open', openRowKeys: ['2'], isHidden: true },
    ])('$title', ({ openRowKeys, isHidden }) => {
        render(
            <OpenRowsContext value={{ openRowKeys, toggleRow: jest.fn() }}>
                <table>
                    <tbody>
                        <OpenableRow rowKey="1">
                            <td>Likes tea.</td>
                        </OpenableRow>
                    </tbody>
                </table>
            </OpenRowsContext>,
        );

        const row = screen.getByRole('row', { hidden: true });

        expect(row.hidden).toBe(isHidden);
    });
});
