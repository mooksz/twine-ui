// Generated from CollapsibleRowsProvider.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useContextOrDie } from '@/hooks/use-context-or-die/use-context-or-die';
import { CollapsibleRowsProvider } from './CollapsibleRowsProvider';
import { CollapsibleRowsContext } from './collapsible-rows-context';

function OpenRows() {
    const { openRowKeys, toggleRow } = useContextOrDie(CollapsibleRowsContext);

    return (
        <>
            <p>Open: {openRowKeys.join(', ')}</p>
            <button type="button" onClick={() => toggleRow('1')}>
                Toggle 1
            </button>
            <button type="button" onClick={() => toggleRow('2')}>
                Toggle 2
            </button>
        </>
    );
}

describe('CollapsibleRowsProvider', () => {
    it('has one open row at a time', async () => {
        const user = userEvent.setup();
        render(
            <CollapsibleRowsProvider>
                <OpenRows />
            </CollapsibleRowsProvider>,
        );

        const firstButton = screen.getByRole('button', { name: 'Toggle 1' });
        const secondButton = screen.getByRole('button', { name: 'Toggle 2' });
        const openRows = screen.getByText(/^Open:/);

        await user.click(firstButton);
        expect(openRows).toHaveTextContent('Open: 1');

        await user.click(secondButton);
        expect(openRows).toHaveTextContent('Open: 2');

        await user.click(secondButton);
        expect(openRows).toHaveTextContent(/^Open:$/);
    });

    it('has several open rows with multiple', async () => {
        const user = userEvent.setup();
        render(
            <CollapsibleRowsProvider multiple>
                <OpenRows />
            </CollapsibleRowsProvider>,
        );

        const firstButton = screen.getByRole('button', { name: 'Toggle 1' });
        const secondButton = screen.getByRole('button', { name: 'Toggle 2' });
        const openRows = screen.getByText(/^Open:/);

        await user.click(firstButton);
        await user.click(secondButton);
        expect(openRows).toHaveTextContent('Open: 1, 2');

        await user.click(firstButton);
        expect(openRows).toHaveTextContent(/^Open: 2$/);
    });
});
