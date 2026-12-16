import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { dictionary } from '@/dictionary/dictionary';
import { LayoutProvider } from '@/providers/layout-provider/LayoutProvider';
import { MainNavigation } from './MainNavigation';

vi.mock('next/navigation', () => ({ usePathname: () => '/' }));

describe('MainNavigation', () => {
    beforeEach(() => {
        vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://example.com');
    });

    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('links to the about page, FAQ and contact in the desktop navigation', () => {
        render(<MainNavigation />, { wrapper: LayoutProvider });

        const desktopNavigation = screen.getByRole('navigation', { name: dictionary('mainNavigation.navigation') });
        const aboutLink = within(desktopNavigation).getByRole('link', {
            name: dictionary('mainNavigation.links.about'),
        });
        const faqLink = within(desktopNavigation).getByRole('link', { name: dictionary('mainNavigation.links.faq') });
        const contactLink = within(desktopNavigation).getByRole('link', {
            name: dictionary('mainNavigation.links.contact'),
        });

        expect(aboutLink).toHaveAttribute('href', '/about');
        expect(faqLink).toHaveAttribute('href', '/faq');
        expect(contactLink).toHaveAttribute('href', '/contact');
    });

    it("opens the desktop navigation's Products panel from its trigger", async () => {
        const user = userEvent.setup();
        render(<MainNavigation />, { wrapper: LayoutProvider });

        const productsTrigger = screen.getByRole('button', { name: dictionary('mainNavigation.links.products') });

        await user.click(productsTrigger);

        expect(productsTrigger).toHaveAttribute('aria-expanded', 'true');
    });

    it("links to all products and to every product in the desktop navigation's Products panel", async () => {
        const user = userEvent.setup();
        render(<MainNavigation />, { wrapper: LayoutProvider });

        const productsTrigger = screen.getByRole('button', { name: dictionary('mainNavigation.links.products') });

        await user.click(productsTrigger);

        const allProductsLink = await screen.findByRole('link', {
            name: dictionary('mainNavigation.links.allProducts'),
        });
        const productOneLink = screen.getByRole('link', { name: dictionary('mainNavigation.links.productOne') });
        const productTwoLink = screen.getByRole('link', { name: dictionary('mainNavigation.links.productTwo') });
        const productThreeLink = screen.getByRole('link', { name: dictionary('mainNavigation.links.productThree') });

        expect(allProductsLink).toHaveAttribute('href', '/products');
        expect(productOneLink).toHaveAttribute('href', '/products/product-one');
        expect(productTwoLink).toHaveAttribute('href', '/products/product-two');
        expect(productThreeLink).toHaveAttribute('href', '/products/product-three');
    });

    it('opens the mobile navigation from its trigger', async () => {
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

    it('lists the products, then the other links, in the mobile navigation', async () => {
        const user = userEvent.setup();
        render(<MainNavigation />, { wrapper: LayoutProvider });

        const mobileTrigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(mobileTrigger);

        const mobilePanel = document.getElementById(mobileTrigger.getAttribute('aria-controls') ?? '');
        const mobileNavigation = within(mobilePanel!).getByRole('navigation', {
            name: dictionary('mainNavigation.navigation'),
        });
        const links = within(mobileNavigation).getAllByRole('link');

        expect(links.map(link => link.getAttribute('href'))).toEqual([
            '/products',
            '/products/product-one',
            '/products/product-two',
            '/products/product-three',
            '/about',
            '/faq',
            '/contact',
        ]);
    });
});
