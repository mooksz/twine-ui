// Generated from MainNavigation.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DICTIONARIES } from '@/dictionary/dictionaries';
import { LayoutProvider } from '@/providers/layout-provider/LayoutProvider';
import { MainNavigation } from './MainNavigation';

const { t } = DICTIONARIES.en;

jest.mock('next/navigation', () => ({ __esModule: true, usePathname: () => '/' }));

describe('MainNavigation', () => {
    it('is the desktop navigation, named the main menu', () => {
        render(<MainNavigation />, { wrapper: LayoutProvider });

        const desktopNavigation = screen.queryByRole('navigation', { name: t('mainNavigation.navigation') });

        expect(desktopNavigation).toBeInTheDocument();
    });

    it('opens the mobile navigation, named the main menu, from its trigger', async () => {
        const user = userEvent.setup();
        render(<MainNavigation />, { wrapper: LayoutProvider });

        const mobileTrigger = screen.getByRole('button', { name: t('mobileNavigation.menu') });

        await user.click(mobileTrigger);

        const mobilePanel = document.getElementById(mobileTrigger.getAttribute('aria-controls') ?? '');
        const mobileNavigation = within(mobilePanel!).queryByRole('navigation', {
            name: t('mainNavigation.navigation'),
        });

        expect(mobileNavigation).toBeInTheDocument();
    });
});
