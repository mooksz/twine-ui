// Generated from ToggleButton.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { OpenRowsContext } from '../../../open-rows-provider/open-rows-context';
import { ToggleButton } from './ToggleButton';

describe('ToggleButton', () => {
    it('toggles its row', async () => {
        const user = userEvent.setup();
        const toggleRow = jest.fn();
        render(
            <OpenRowsContext value={{ openRowKeys: [], toggleRow }}>
                <ToggleButton rowKey="1" label="More info about" rowNameIds="jane-name" contentRowId="jane-content" />
            </OpenRowsContext>,
        );

        const toggle = screen.getByRole('button');
        await user.click(toggle);

        expect(toggleRow).toHaveBeenCalledWith('1');
    });

    it.each([
        { title: 'expanded when its row is open', openRowKeys: ['1'], isExpanded: 'true' },
        { title: 'collapsed when only another row is open', openRowKeys: ['2'], isExpanded: 'false' },
    ])('is $title', ({ openRowKeys, isExpanded }) => {
        render(
            <OpenRowsContext value={{ openRowKeys, toggleRow: jest.fn() }}>
                <ToggleButton rowKey="1" label="More info about" rowNameIds="jane-name" contentRowId="jane-content" />
            </OpenRowsContext>,
        );

        const toggle = screen.getByRole('button');

        expect(toggle).toHaveAttribute('aria-expanded', isExpanded);
        expect(toggle).toHaveAttribute('aria-controls', 'jane-content');
    });
});
