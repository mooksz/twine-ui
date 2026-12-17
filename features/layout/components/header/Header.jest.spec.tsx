// Generated from Header.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from '@jest/globals';
import { dictionary } from '@/dictionary/dictionary';
import { LayoutProvider } from '@/providers/layout-provider/LayoutProvider';
import { MainNavigation } from '../main-navigation/MainNavigation';
import { Header } from './Header';
import css from './Header.module.scss';

jest.mock('next/navigation', () => ({ __esModule: true, usePathname: () => '/' }));

function scrollPageTo(scrollY: number) {
    Object.defineProperty(window, 'scrollY', { value: scrollY, configurable: true });
    act(() => {
        window.dispatchEvent(new Event('scroll'));
    });
}

describe('Header', () => {
    beforeEach(() => {
        Object.defineProperty(document.documentElement, 'scrollHeight', { value: 2000, configurable: true });
        Object.defineProperty(window, 'innerHeight', { value: 800, configurable: true });
    });

    afterEach(() => {
        Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
    });

    it('is the page’s banner landmark', () => {
        render(<Header />, { wrapper: LayoutProvider });

        const header = screen.queryByRole('banner');

        expect(header).toBeInTheDocument();
    });

    it('stays in place on a scroll down with hideOnScroll off', () => {
        render(<Header hideOnScroll={false} />, { wrapper: LayoutProvider });

        const header = screen.getByRole('banner');
        scrollPageTo(400);

        expect(header).not.toHaveClass(css.hidden);
    });

    it('hides on a scroll down', () => {
        render(<Header />, { wrapper: LayoutProvider });

        const header = screen.getByRole('banner');
        scrollPageTo(400);

        expect(header).toHaveClass(css.hidden);
    });

    it('stays hidden on a small scroll up', () => {
        render(<Header />, { wrapper: LayoutProvider });

        const header = screen.getByRole('banner');
        scrollPageTo(400);
        scrollPageTo(390);

        expect(header).toHaveClass(css.hidden);
    });

    it('comes back on a scroll up', () => {
        render(<Header />, { wrapper: LayoutProvider });

        const header = screen.getByRole('banner');
        scrollPageTo(400);
        scrollPageTo(300);

        expect(header).not.toHaveClass(css.hidden);
    });

    it('stays hidden when the page bounces back from past its bottom', () => {
        render(<Header />, { wrapper: LayoutProvider });

        const header = screen.getByRole('banner');
        scrollPageTo(1200);
        scrollPageTo(1300);
        scrollPageTo(1200);

        expect(header).toHaveClass(css.hidden);
    });

    it('comes back once the mobile navigation opens', async () => {
        const user = userEvent.setup();
        render(
            <>
                <Header />
                <MainNavigation />
            </>,
            { wrapper: LayoutProvider },
        );

        const header = screen.getByRole('banner');
        const mobileTrigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });
        scrollPageTo(400);
        await user.click(mobileTrigger);

        expect(header).not.toHaveClass(css.hidden);
    });

    it('stays visible on a scroll down while the mobile navigation is open', async () => {
        const user = userEvent.setup();
        render(
            <>
                <Header />
                <MainNavigation />
            </>,
            { wrapper: LayoutProvider },
        );

        const header = screen.getByRole('banner');
        const mobileTrigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });
        await user.click(mobileTrigger);
        scrollPageTo(400);

        expect(header).not.toHaveClass(css.hidden);
    });
});
