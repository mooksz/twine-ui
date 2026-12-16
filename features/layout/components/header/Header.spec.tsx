import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { WEB_APP } from '@/consts/web-app';
import { dictionary } from '@/dictionary/dictionary';
import { LayoutProvider } from '@/providers/layout-provider/LayoutProvider';
import { Main } from '@/components/atoms/main/Main';
import { PAGE_ROUTES } from '../../consts/page-routes';
import { Header } from './Header';
import css from './Header.module.scss';

vi.mock('next/navigation', () => ({ usePathname: () => '/' }));

function scrollPageTo(scrollY: number) {
    Object.defineProperty(window, 'scrollY', { value: scrollY, configurable: true });
    act(() => {
        window.dispatchEvent(new Event('scroll'));
    });
}

describe('Header', () => {
    beforeEach(() => {
        vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://example.com');
        Object.defineProperty(document.documentElement, 'scrollHeight', { value: 2000, configurable: true });
        Object.defineProperty(window, 'innerHeight', { value: 800, configurable: true });
    });

    afterEach(() => {
        vi.unstubAllEnvs();
        Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
    });

    it('is the page’s banner landmark', () => {
        render(<Header />, { wrapper: LayoutProvider });

        const header = screen.queryByRole('banner');

        expect(header).toBeInTheDocument();
    });

    it('links its logo to the homepage', () => {
        render(<Header />, { wrapper: LayoutProvider });

        const logo = screen.getByRole('link', { name: WEB_APP.name });

        expect(logo).toHaveAttribute('href', '/');
    });

    it('holds the main navigation', () => {
        render(<Header />, { wrapper: LayoutProvider });

        const header = screen.getByRole('banner');
        const navigation = within(header).queryByRole('navigation', { name: dictionary('mainNavigation.navigation') });

        expect(navigation).toBeInTheDocument();
    });

    it('links to the contact page with a button and, on small screens, an icon button', () => {
        render(<Header />, { wrapper: LayoutProvider });

        const [contactIconLink, contactLink] = screen.getAllByRole('link', { name: dictionary('header.contact') });

        expect(contactIconLink).toHaveAttribute('href', PAGE_ROUTES.contact);
        expect(contactIconLink).not.toHaveTextContent(dictionary('header.contact'));
        expect(contactLink).toHaveAttribute('href', PAGE_ROUTES.contact);
        expect(contactLink).toHaveTextContent(dictionary('header.contact'));
    });

    it('keeps the open mobile navigation open on a click on the logo', async () => {
        const user = userEvent.setup();
        render(<Header />, { wrapper: LayoutProvider });

        const mobileTrigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });
        const logo = screen.getByRole('link', { name: WEB_APP.name });
        await user.click(mobileTrigger);
        await user.click(logo);

        expect(mobileTrigger).toHaveAttribute('aria-expanded', 'true');
    });

    it('keeps the open mobile navigation open on a click on the contact icon button', async () => {
        const user = userEvent.setup();
        render(<Header />, { wrapper: LayoutProvider });

        const mobileTrigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });
        const [contactIconLink] = screen.getAllByRole('link', { name: dictionary('header.contact') });
        await user.click(mobileTrigger);
        await user.click(contactIconLink);

        expect(mobileTrigger).toHaveAttribute('aria-expanded', 'true');
    });

    it('makes the page behind the open mobile navigation inert, but not itself', async () => {
        const user = userEvent.setup();
        render(
            <>
                <Header />
                <Main>Page</Main>
            </>,
            { wrapper: LayoutProvider },
        );

        const header = screen.getByRole('banner');
        const main = screen.getByRole('main');
        const mobileTrigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });
        await user.click(mobileTrigger);

        expect(main).toHaveAttribute('inert');
        expect(header).not.toHaveAttribute('inert');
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
        render(<Header />, { wrapper: LayoutProvider });

        const header = screen.getByRole('banner');
        const mobileTrigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });
        scrollPageTo(400);
        await user.click(mobileTrigger);

        expect(header).not.toHaveClass(css.hidden);
    });

    it('stays visible on a scroll down while the mobile navigation is open', async () => {
        const user = userEvent.setup();
        render(<Header />, { wrapper: LayoutProvider });

        const header = screen.getByRole('banner');
        const mobileTrigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });
        await user.click(mobileTrigger);
        scrollPageTo(400);

        expect(header).not.toHaveClass(css.hidden);
    });
});
