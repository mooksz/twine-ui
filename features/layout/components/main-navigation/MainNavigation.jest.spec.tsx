// Generated from MainNavigation.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from '@jest/globals';
import { dictionary } from '@/dictionary/dictionary';
import { LayoutProvider } from '@/providers/layout-provider/LayoutProvider';
import { MainNavigation } from './MainNavigation';

jest.mock('next/navigation', () => ({ __esModule: true, usePathname: () => '/' }));

describe('MainNavigation', () => {
    it('is the desktop navigation, named the main menu', () => {
        render(<MainNavigation />, { wrapper: LayoutProvider });

        const desktopNavigation = screen.queryByRole('navigation', { name: dictionary('mainNavigation.navigation') });

        expect(desktopNavigation).toBeInTheDocument();
    });

    it('opens the mobile navigation, named the main menu, from its trigger', async () => {
        const user = userEvent.setup();
        render(<MainNavigation />, { wrapper: LayoutProvider });

        const mobileTrigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(mobileTrigger);

        const mobilePanel = document.getElementById(mobileTrigger.getAttribute('aria-controls') ?? '');
        const mobileNavigation = within(mobilePanel!).queryByRole('navigation', {
            name: dictionary('mainNavigation.navigation'),
        });

        expect(mobileNavigation).toBeInTheDocument();
    });
});
