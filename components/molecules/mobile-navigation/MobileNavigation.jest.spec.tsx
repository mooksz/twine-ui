// Generated from MobileNavigation.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { Route } from 'next';
import { useRef } from 'react';
import { runAxe } from '@/utils/run-axe';
import { dictionary } from '@/dictionary/dictionary';
import type { NavigationItem } from '@/types/navigation';
import { LayoutContext } from '@/providers/layout-provider/layout-context';
import { LayoutProvider } from '@/providers/layout-provider/LayoutProvider';
import { MobileNavigation } from './MobileNavigation';

const navigation = { pathname: '/' };

jest.mock('next/navigation', () => ({ __esModule: true, usePathname: () => navigation.pathname }));

const ITEMS: NavigationItem[] = [
    {
        label: 'Products',
        items: [
            { label: 'Shoes', href: '/products/shoes' as Route },
            { label: 'Bags', href: '/products/bags' as Route },
        ],
    },
    { label: 'About', href: '/about' as Route },
    { label: 'Contact', href: '/contact' as Route },
];

describe('MobileNavigation', () => {
    beforeEach(() => {
        navigation.pathname = '/';
        jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: 'https://example.com' });
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('has a collapsed trigger named from the dictionary', () => {
        render(<MobileNavigation label="Main" items={ITEMS} />, { wrapper: LayoutProvider });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('names the trigger with its triggerLabel', () => {
        render(<MobileNavigation label="Account" triggerLabel="Account menu" items={ITEMS} />, {
            wrapper: LayoutProvider,
        });

        const trigger = screen.getByRole('button');

        expect(trigger).toHaveAccessibleName('Account menu');
    });

    it('keeps its triggerLabel once open', async () => {
        const user = userEvent.setup();
        render(<MobileNavigation label="Account" triggerLabel="Account menu" items={ITEMS} />, {
            wrapper: LayoutProvider,
        });

        const trigger = screen.getByRole('button');

        await user.click(trigger);

        expect(trigger).toHaveAttribute('aria-expanded', 'true');
        expect(trigger).toHaveAccessibleName('Account menu');
    });

    it('has no navigation while closed', () => {
        render(<MobileNavigation label="Main" items={ITEMS} />, { wrapper: LayoutProvider });

        const mainNavigation = screen.queryByRole('navigation', { name: 'Main' });

        expect(mainNavigation).not.toBeInTheDocument();
    });

    it('expands the trigger on a click', async () => {
        const user = userEvent.setup();
        render(<MobileNavigation label="Main" items={ITEMS} />, { wrapper: LayoutProvider });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);

        expect(trigger).toHaveAttribute('aria-expanded', 'true');
    });

    it('shows a navigation landmark named by its label once open', async () => {
        const user = userEvent.setup();
        render(<MobileNavigation label="Main" items={ITEMS} />, { wrapper: LayoutProvider });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);

        const mainNavigation = screen.getByRole('navigation', { name: 'Main' });

        expect(mainNavigation).toBeInTheDocument();
    });

    it('collapses the trigger on a second click', async () => {
        const user = userEvent.setup();
        render(<MobileNavigation label="Main" items={ITEMS} />, { wrapper: LayoutProvider });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);
        await user.click(trigger);

        expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it("lists a group's links in its place", async () => {
        const user = userEvent.setup();
        render(<MobileNavigation label="Main" items={ITEMS} />, { wrapper: LayoutProvider });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);

        const mainNavigation = screen.getByRole('navigation', { name: 'Main' });
        const links = within(mainNavigation).getAllByRole('link');

        expect(links.map(link => link.getAttribute('href'))).toEqual([
            '/products/shoes',
            '/products/bags',
            '/about',
            '/contact',
        ]);
    });

    it("doesn't show a group's label", async () => {
        const user = userEvent.setup();
        render(<MobileNavigation label="Main" items={ITEMS} />, { wrapper: LayoutProvider });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);

        const mainNavigation = screen.getByRole('navigation', { name: 'Main' });
        const productsLabel = within(mainNavigation).queryByText('Products');

        expect(productsLabel).not.toBeInTheDocument();
    });

    it('separates the links with separators', async () => {
        const user = userEvent.setup();
        render(<MobileNavigation label="Main" items={ITEMS} />, { wrapper: LayoutProvider });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);

        const mainNavigation = screen.getByRole('navigation', { name: 'Main' });
        const separators = within(mainNavigation).getAllByRole('separator');

        expect(separators).toHaveLength(3);
    });

    it("marks the current page's link with aria-current", async () => {
        navigation.pathname = '/products/bags';
        const user = userEvent.setup();
        render(<MobileNavigation label="Main" items={ITEMS} />, { wrapper: LayoutProvider });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);

        const bagsLink = screen.getByRole('link', { name: 'Bags' });
        const shoesLink = screen.getByRole('link', { name: 'Shoes' });

        expect(bagsLink).toHaveAttribute('aria-current', 'page');
        expect(shoesLink).not.toHaveAttribute('aria-current');
    });

    it('locks the page scroll while open', async () => {
        const user = userEvent.setup();
        render(<MobileNavigation label="Main" items={ITEMS} />, { wrapper: LayoutProvider });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);

        expect(document.documentElement).toHaveStyle({ overflow: 'hidden' });
    });

    it('unlocks the page scroll once closed', async () => {
        const user = userEvent.setup();
        render(<MobileNavigation label="Main" items={ITEMS} />, { wrapper: LayoutProvider });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);
        await user.click(trigger);

        expect(document.documentElement).not.toHaveStyle({ overflow: 'hidden' });
    });

    it('reports true to onOpenChange once open', async () => {
        const user = userEvent.setup();
        const onOpenChange = jest.fn();
        render(<MobileNavigation label="Main" items={ITEMS} onOpenChange={onOpenChange} />, {
            wrapper: LayoutProvider,
        });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);

        expect(onOpenChange).toHaveBeenLastCalledWith(true);
    });

    it('reports false to onOpenChange once closed', async () => {
        const user = userEvent.setup();
        const onOpenChange = jest.fn();
        render(<MobileNavigation label="Main" items={ITEMS} onOpenChange={onOpenChange} />, {
            wrapper: LayoutProvider,
        });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);
        await user.click(trigger);

        expect(onOpenChange).toHaveBeenLastCalledWith(false);
    });

    it('closes on Escape', async () => {
        const user = userEvent.setup();
        render(<MobileNavigation label="Main" items={ITEMS} />, { wrapper: LayoutProvider });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);
        await user.tab();
        await user.keyboard('{Escape}');

        const mainNavigation = screen.queryByRole('navigation', { name: 'Main' });

        expect(mainNavigation).not.toBeInTheDocument();
    });

    it('moves focus back to the trigger on Escape', async () => {
        const user = userEvent.setup();
        render(<MobileNavigation label="Main" items={ITEMS} />, { wrapper: LayoutProvider });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);
        await user.tab();
        await user.keyboard('{Escape}');

        expect(trigger).toHaveFocus();
    });

    it('closes on a click on the backdrop', async () => {
        const user = userEvent.setup();
        render(<MobileNavigation label="Main" items={ITEMS} />, { wrapper: LayoutProvider });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);

        const mainNavigation = screen.getByRole('navigation', { name: 'Main' });
        const backdrop = mainNavigation.parentElement as HTMLElement;

        await user.click(backdrop);

        expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('closes on a click outside it', async () => {
        const user = userEvent.setup();
        render(
            <>
                <MobileNavigation label="Main" items={ITEMS} />
                <p>Outside</p>
            </>,
            { wrapper: LayoutProvider },
        );

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });
        const outsideText = screen.getByText('Outside');

        await user.click(trigger);
        await user.click(outsideText);

        expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('stays open on a click inside the navigation', async () => {
        const user = userEvent.setup();
        render(<MobileNavigation label="Main" items={ITEMS} />, { wrapper: LayoutProvider });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);

        const mainNavigation = screen.getByRole('navigation', { name: 'Main' });

        await user.click(mainNavigation);

        expect(trigger).toHaveAttribute('aria-expanded', 'true');
    });

    it('closes when the current page changes', async () => {
        const user = userEvent.setup();
        const { rerender } = render(<MobileNavigation label="Main" items={ITEMS} />, { wrapper: LayoutProvider });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);
        navigation.pathname = '/about';
        rerender(<MobileNavigation label="Main" items={ITEMS} />);

        expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('closes when Tab moves focus from the last link out of it', async () => {
        const user = userEvent.setup();
        render(
            <>
                <MobileNavigation label="Main" items={ITEMS} />
                <button type="button">Outside</button>
            </>,
            { wrapper: LayoutProvider },
        );

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);

        const contactLink = screen.getByRole('link', { name: 'Contact' });

        contactLink.focus();
        await user.tab();

        expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('stays open on a click inside its containerRef', async () => {
        const user = userEvent.setup();
        render(<NavigationInContainer />, { wrapper: LayoutProvider });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });
        const containerText = screen.getByText('Inside the container');

        await user.click(trigger);
        await user.click(containerText);

        expect(trigger).toHaveAttribute('aria-expanded', 'true');
    });

    it('stays open when focus moves inside its containerRef', async () => {
        const user = userEvent.setup();
        render(<NavigationInContainer />, { wrapper: LayoutProvider });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);
        await user.tab({ shift: true });

        expect(trigger).toHaveAttribute('aria-expanded', 'true');
    });

    it('is open while its open prop is true', () => {
        render(<MobileNavigation label="Main" items={ITEMS} open />, { wrapper: LayoutProvider });

        const mainNavigation = screen.queryByRole('navigation', { name: 'Main' });

        expect(mainNavigation).toBeInTheDocument();
    });

    it('stays closed on a click while its open prop is false', async () => {
        const user = userEvent.setup();
        render(<MobileNavigation label="Main" items={ITEMS} open={false} />, { wrapper: LayoutProvider });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);

        expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('reports true to onOpenChange on a click while its open prop is false', async () => {
        const user = userEvent.setup();
        const onOpenChange = jest.fn();
        render(<MobileNavigation label="Main" items={ITEMS} open={false} onOpenChange={onOpenChange} />, {
            wrapper: LayoutProvider,
        });

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });

        await user.click(trigger);

        expect(onOpenChange).toHaveBeenLastCalledWith(true);
    });

    it('reports false to onOpenChange when the current page changes while its open prop is true', () => {
        const onOpenChange = jest.fn();
        const { rerender } = render(<MobileNavigation label="Main" items={ITEMS} open onOpenChange={onOpenChange} />, {
            wrapper: LayoutProvider,
        });

        navigation.pathname = '/about';
        rerender(<MobileNavigation label="Main" items={ITEMS} open onOpenChange={onOpenChange} />);

        expect(onOpenChange).toHaveBeenLastCalledWith(false);
    });

    it('reports false to onOpenChange when removed while open', () => {
        const onOpenChange = jest.fn();
        const { unmount } = render(
            <MobileNavigation label="Main" items={ITEMS} defaultOpen onOpenChange={onOpenChange} />,
            { wrapper: LayoutProvider },
        );

        unmount();

        expect(onOpenChange).toHaveBeenLastCalledWith(false);
    });

    it('adds its className to its root', () => {
        const { container } = render(<MobileNavigation label="Main" items={ITEMS} className="custom" />, {
            wrapper: LayoutProvider,
        });

        const root = container.firstElementChild;

        expect(root).toHaveClass('custom');
    });

    it('passes its id and data attributes on to its root', () => {
        const { container } = render(<MobileNavigation label="Main" items={ITEMS} id="own-id" data-track="order" />, {
            wrapper: LayoutProvider,
        });

        const root = container.firstElementChild;

        expect(root).toHaveAttribute('id', 'own-id');
        expect(root).toHaveAttribute('data-track', 'order');
    });

    it('has no accessibility violations', async () => {
        render(<MobileNavigation label="Main" items={ITEMS} defaultOpen />, { wrapper: LayoutProvider });

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });

    it('tells LayoutProvider it opened', async () => {
        const user = userEvent.setup();
        const setMobileNavigationOpen = jest.fn();
        render(
            <LayoutContext value={{ mobileNavigationOpen: false, setMobileNavigationOpen }}>
                <MobileNavigation label="Main" items={ITEMS} />
            </LayoutContext>,
        );

        const trigger = screen.getByRole('button', { name: dictionary('mobileNavigation.menu') });
        await user.click(trigger);

        expect(setMobileNavigationOpen).toHaveBeenCalledWith(true);
    });
});

function NavigationInContainer() {
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <>
            <div ref={containerRef}>
                <p>Inside the container</p>
                <button type="button">Container button</button>
                <MobileNavigation label="Main" items={ITEMS} containerRef={containerRef} />
            </div>
            <p>Outside</p>
        </>
    );
}
