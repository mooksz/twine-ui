// Generated from UntilFoundContent.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { act, render, screen } from '@testing-library/react';
import { CollapsibleRowsContext } from '../../../collapsible-rows-provider/collapsible-rows-context';
import { UntilFoundContent } from './UntilFoundContent';

describe('UntilFoundContent', () => {
    it.each([
        { title: 'shows when its row is open', openRowKeys: ['1'], hidden: null },
        { title: 'is hidden until found when only another row is open', openRowKeys: ['2'], hidden: 'until-found' },
    ])('$title', ({ openRowKeys, hidden }) => {
        render(
            <CollapsibleRowsContext value={{ openRowKeys, toggleRow: jest.fn() }}>
                <UntilFoundContent rowKey="1">Likes tea.</UntilFoundContent>
            </CollapsibleRowsContext>,
        );

        const content = screen.getByText('Likes tea.');

        expect(content.getAttribute('hidden')).toBe(hidden);
    });

    it('toggles its row when the page search finds text in it', () => {
        const toggleRow = jest.fn();
        render(
            <CollapsibleRowsContext value={{ openRowKeys: [], toggleRow }}>
                <UntilFoundContent rowKey="1">Likes tea.</UntilFoundContent>
            </CollapsibleRowsContext>,
        );

        const content = screen.getByText('Likes tea.');

        act(() => {
            content.dispatchEvent(new Event('beforematch', { bubbles: true }));
        });

        expect(toggleRow).toHaveBeenCalledWith('1');
    });
});
