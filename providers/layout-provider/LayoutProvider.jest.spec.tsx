// Generated from LayoutProvider.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from '@jest/globals';
import { useContextOrDie } from '@/hooks/use-context-or-die/use-context-or-die';
import { Main } from '@/components/atoms/main/Main';
import { LayoutContext } from './layout-context';
import { LayoutProvider } from './LayoutProvider';

function OpenMobileNavigationButton() {
    const { setMobileNavigationOpen } = useContextOrDie(LayoutContext);

    return (
        <button type="button" onClick={() => setMobileNavigationOpen(true)}>
            Open
        </button>
    );
}

describe('LayoutProvider', () => {
    it('makes Main inert once the mobile navigation opens', async () => {
        const user = userEvent.setup();
        render(
            <LayoutProvider>
                <OpenMobileNavigationButton />
                <Main>Page</Main>
            </LayoutProvider>,
        );

        const openButton = screen.getByRole('button', { name: 'Open' });
        const main = screen.getByRole('main');
        await user.click(openButton);

        expect(main).toHaveAttribute('inert');
    });
});
