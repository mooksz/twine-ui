// Generated from CollapsibleButton.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CollapsibleRowsContext } from '../../../collapsible-rows-provider/collapsible-rows-context';
import { CollapsibleButton } from './CollapsibleButton';

describe('CollapsibleButton', () => {
    it('toggles its row', async () => {
        const user = userEvent.setup();
        const toggleRow = jest.fn();
        render(
            <CollapsibleRowsContext value={{ openRowKeys: [], toggleRow }}>
                <CollapsibleButton
                    rowKey="1"
                    label="More info about"
                    rowNameIds="jane-name"
                    collapsibleRowId="jane-collapsible-row"
                />
            </CollapsibleRowsContext>,
        );

        const button = screen.getByRole('button');
        await user.click(button);

        expect(toggleRow).toHaveBeenCalledWith('1');
    });

    it.each([
        { title: 'expanded when its row is open', openRowKeys: ['1'], isExpanded: 'true' },
        { title: 'collapsed when only another row is open', openRowKeys: ['2'], isExpanded: 'false' },
    ])('is $title', ({ openRowKeys, isExpanded }) => {
        render(
            <CollapsibleRowsContext value={{ openRowKeys, toggleRow: jest.fn() }}>
                <CollapsibleButton
                    rowKey="1"
                    label="More info about"
                    rowNameIds="jane-name"
                    collapsibleRowId="jane-collapsible-row"
                />
            </CollapsibleRowsContext>,
        );

        const button = screen.getByRole('button');

        expect(button).toHaveAttribute('aria-expanded', isExpanded);
        expect(button).toHaveAttribute('aria-controls', 'jane-collapsible-row');
    });
});
