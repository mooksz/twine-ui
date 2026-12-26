// Generated from DesktopNavigation.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { Route } from 'next';
import { runAxe } from '@/utils/run-axe';
import type { NavigationItem } from '@/types/navigation';
import { DesktopNavigation } from './DesktopNavigation';
import css from './DesktopNavigation.module.scss';

const navigation = { pathname: '/' };

jest.mock('next/navigation', () => ({ __esModule: true, usePathname: () => navigation.pathname }));

const ITEMS: NavigationItem[] = [
    {
        label: 'Products',
        items: [
            { label: 'All products', href: '/products' as Route },
            { label: 'Shoes', href: '/products/shoes' as Route },
            { label: 'Bags', href: '/products/bags' as Route },
        ],
    },
    { label: 'About', href: '/about' as Route },
    { label: 'Contact', href: '/contact' as Route },
];

describe('DesktopNavigation', () => {
    beforeEach(() => {
        navigation.pathname = '/';
        jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: 'https://example.com' });
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('is a navigation landmark named by its label, with a link per item', () => {
        render(<DesktopNavigation label="Main" items={ITEMS} />);

        const mainNavigation = screen.getByRole('navigation', { name: 'Main' });
        const aboutLink = within(mainNavigation).getByRole('link', { name: 'About' });
        const contactLink = within(mainNavigation).getByRole('link', { name: 'Contact' });

        expect(aboutLink).toHaveAttribute('href', '/about');
        expect(contactLink).toHaveAttribute('href', '/contact');
    });

    it('renders a group as a collapsed button named by its label, not a link', () => {
        render(<DesktopNavigation label="Main" items={ITEMS} />);

        const productsTrigger = screen.getByRole('button', { name: 'Products' });
        const productsLink = screen.queryByRole('link', { name: 'Products' });

        expect(productsTrigger).toHaveAttribute('aria-expanded', 'false');
        expect(productsLink).not.toBeInTheDocument();
    });

    it("opens a group's panel with its links on click", async () => {
        const user = userEvent.setup();
        render(<DesktopNavigation label="Main" items={ITEMS} />);

        const productsTrigger = screen.getByRole('button', { name: 'Products' });

        await user.click(productsTrigger);

        const allProductsLink = await screen.findByRole('link', { name: 'All products' });
        const shoesLink = screen.getByRole('link', { name: 'Shoes' });
        const bagsLink = screen.getByRole('link', { name: 'Bags' });

        expect(productsTrigger).toHaveAttribute('aria-expanded', 'true');
        expect(allProductsLink).toHaveAttribute('href', '/products');
        expect(shoesLink).toHaveAttribute('href', '/products/shoes');
        expect(bagsLink).toHaveAttribute('href', '/products/bags');
    });

    it("opens a group's panel on hover", async () => {
        const user = userEvent.setup();
        render(<DesktopNavigation label="Main" items={ITEMS} />);

        const productsTrigger = screen.getByRole('button', { name: 'Products' });

        await user.hover(productsTrigger);

        const shoesLink = await screen.findByRole('link', { name: 'Shoes' });

        expect(productsTrigger).toHaveAttribute('aria-expanded', 'true');
        expect(shoesLink).toBeInTheDocument();
    });

    it.each([
        ['Enter', '{Enter}'],
        ['Space', '[Space]'],
    ])("opens a group's panel with %s", async (_keyName, key) => {
        const user = userEvent.setup();
        render(<DesktopNavigation label="Main" items={ITEMS} />);

        const productsTrigger = screen.getByRole('button', { name: 'Products' });

        await user.tab();
        await user.keyboard(key);

        const shoesLink = await screen.findByRole('link', { name: 'Shoes' });

        expect(productsTrigger).toHaveFocus();
        expect(productsTrigger).toHaveAttribute('aria-expanded', 'true');
        expect(shoesLink).toBeInTheDocument();
    });

    it("closes a group's panel with Escape", async () => {
        const user = userEvent.setup();
        render(<DesktopNavigation label="Main" items={ITEMS} />);

        const productsTrigger = screen.getByRole('button', { name: 'Products' });

        await user.click(productsTrigger);
        await screen.findByRole('link', { name: 'Shoes' });
        await user.keyboard('{Escape}');

        expect(productsTrigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('moves Tab from the trigger through the open panel to the next link', async () => {
        const user = userEvent.setup();
        render(<DesktopNavigation label="Main" items={ITEMS} />);

        const productsTrigger = screen.getByRole('button', { name: 'Products' });
        const aboutLink = screen.getByRole('link', { name: 'About' });

        await user.tab();
        await user.keyboard('{Enter}');

        const allProductsLink = await screen.findByRole('link', { name: 'All products' });
        const shoesLink = screen.getByRole('link', { name: 'Shoes' });
        const bagsLink = screen.getByRole('link', { name: 'Bags' });

        expect(productsTrigger).toHaveFocus();

        await user.tab();

        expect(allProductsLink).toHaveFocus();

        await user.tab();

        expect(shoesLink).toHaveFocus();

        await user.tab();

        expect(bagsLink).toHaveFocus();

        await user.tab();

        expect(aboutLink).toHaveFocus();
    });

    it('has no menu roles', async () => {
        const user = userEvent.setup();
        render(<DesktopNavigation label="Main" items={ITEMS} />);

        const productsTrigger = screen.getByRole('button', { name: 'Products' });

        await user.click(productsTrigger);
        await screen.findByRole('link', { name: 'Shoes' });

        const menu = screen.queryByRole('menu');
        const menubar = screen.queryByRole('menubar');
        const menuItems = screen.queryAllByRole('menuitem');

        expect(menu).not.toBeInTheDocument();
        expect(menubar).not.toBeInTheDocument();
        expect(menuItems).toHaveLength(0);
    });

    it("marks the current page's link with aria-current", () => {
        navigation.pathname = '/about';
        render(<DesktopNavigation label="Main" items={ITEMS} />);

        const aboutLink = screen.getByRole('link', { name: 'About' });
        const contactLink = screen.getByRole('link', { name: 'Contact' });

        expect(aboutLink).toHaveAttribute('aria-current', 'page');
        expect(contactLink).not.toHaveAttribute('aria-current');
    });

    it("marks the current page's link in a group's panel with aria-current", async () => {
        navigation.pathname = '/products/shoes';
        const user = userEvent.setup();
        render(<DesktopNavigation label="Main" items={ITEMS} />);

        const productsTrigger = screen.getByRole('button', { name: 'Products' });

        await user.click(productsTrigger);

        const shoesLink = await screen.findByRole('link', { name: 'Shoes' });
        const allProductsLink = screen.getByRole('link', { name: 'All products' });

        expect(shoesLink).toHaveAttribute('aria-current', 'page');
        expect(allProductsLink).not.toHaveAttribute('aria-current');
    });

    it("styles a group's trigger as current when its panel holds the current page", () => {
        navigation.pathname = '/products/bags';
        render(<DesktopNavigation label="Main" items={ITEMS} />);

        const productsTrigger = screen.getByRole('button', { name: 'Products' });

        expect(productsTrigger).toHaveClass(css.current);
    });

    it("doesn't style a group's trigger as current when its panel doesn't hold the current page", () => {
        navigation.pathname = '/about';
        render(<DesktopNavigation label="Main" items={ITEMS} />);

        const productsTrigger = screen.getByRole('button', { name: 'Products' });

        expect(productsTrigger).not.toHaveClass(css.current);
    });

    it('opens the group whose label is the defaultValue', async () => {
        render(<DesktopNavigation label="Main" items={ITEMS} defaultValue="Products" />);

        const productsTrigger = screen.getByRole('button', { name: 'Products' });
        const shoesLink = await screen.findByRole('link', { name: 'Shoes' });

        expect(productsTrigger).toHaveAttribute('aria-expanded', 'true');
        expect(shoesLink).toBeInTheDocument();
    });

    it('adds its className to the navigation', () => {
        render(<DesktopNavigation label="Main" items={ITEMS} className="custom" />);

        const mainNavigation = screen.getByRole('navigation', { name: 'Main' });

        expect(mainNavigation).toHaveClass('custom');
    });

    it("points a group's chevron up while its panel is open", async () => {
        const user = userEvent.setup();
        render(<DesktopNavigation label="Main" items={ITEMS} />);

        const productsTrigger = screen.getByRole('button', { name: 'Products' });
        const chevron = productsTrigger.querySelector('svg');
        await user.click(productsTrigger);

        expect(chevron).toHaveAttribute('data-orientation', 'up');
    });

    it('has no accessibility violations', async () => {
        render(<DesktopNavigation label="Main" items={ITEMS} defaultValue="Products" />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
