// Generated from Link.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentProps } from 'react';
import { runAxe } from '@/utils/run-axe';
import { t } from '@/dictionary/dictionary';
import { Link } from './Link';
import css from './Link.module.scss';

/*
 * Next's Link renders a plain <a> too, so from the DOM alone there's no telling
 * it apart. This stand-in marks the <a> it renders, so a spec can see which one
 * Link chose.
 */
jest.mock('next/link', () => ({
    __esModule: true,
    default: ({ children, ...props }: ComponentProps<'a'>) => (
        <a data-next-link="" {...props}>
            {children}
        </a>
    ),
}));

describe('Link', () => {
    beforeEach(() => {
        jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: 'https://example.com' });
    });

    afterEach(() => {
        jest.restoreAllMocks();
        jest.restoreAllMocks();
    });

    describe('internal', () => {
        it.each(['/', 'https://example.com/contact', 'https://www.example.com/contact'] as const)(
            'routes %s through Next',
            href => {
                render(<Link href={href}>Home</Link>);

                const link = screen.getByRole('link', { name: 'Home' });

                expect(link).toHaveAttribute('data-next-link');
                expect(link).toHaveAttribute('href', href);
            },
        );

        it('stays in the same tab, without the external warnings and icon', () => {
            render(<Link href="https://example.com/contact">Contact</Link>);

            const link = screen.getByRole('link', { name: 'Contact' });
            const icon = link.querySelector('svg');

            expect(link).not.toHaveAttribute('target');
            expect(link).not.toHaveAttribute('rel');
            expect(icon).toBeNull();
            expect(link.textContent).toBe('Contact');
        });

        it('keeps a rel and target it is given', () => {
            render(
                <Link href="/" rel="nofollow" target="_blank">
                    Home
                </Link>,
            );

            const link = screen.getByRole('link');

            expect(link).toHaveAttribute('rel', 'nofollow');
            expect(link).toHaveAttribute('target', '_blank');
        });

        it('renders a plain link for nonNextLink, outside Next routing', () => {
            render(
                <Link href="/" nonNextLink>
                    Home
                </Link>,
            );

            const link = screen.getByRole('link', { name: 'Home' });

            expect(link).not.toHaveAttribute('data-next-link');
            expect(link).toHaveAttribute('href', '/');
        });
    });

    describe('mailto, tel and in-page links', () => {
        it.each(['mailto:info@example.com', 'tel:+15555550100', '#intro'] as const)(
            'renders %s as a plain link, outside Next routing',
            href => {
                render(<Link href={href}>Contact</Link>);

                const link = screen.getByRole('link', { name: 'Contact' });

                const icon = link.querySelector('svg');

                expect(link).not.toHaveAttribute('data-next-link');
                expect(link).toHaveAttribute('href', href);
                expect(link).not.toHaveAttribute('target');
                expect(link).not.toHaveAttribute('rel');
                expect(icon).toBeNull();
                expect(link.textContent).toBe('Contact');
            },
        );
    });

    describe('external', () => {
        it('is a plain link that opens in a new tab, without access to our page', () => {
            render(<Link href="https://www.instagram.com/">Instagram</Link>);

            const link = screen.getByRole('link', { name: /^Instagram/ });

            expect(link).not.toHaveAttribute('data-next-link');
            expect(link).toHaveAttribute('target', '_blank');
            expect(link).toHaveAttribute('rel', 'external noopener noreferrer');
        });

        it('keeps a rel and target it is given', () => {
            render(
                <Link href="https://www.instagram.com/" rel="me" target="_self">
                    Instagram
                </Link>,
            );

            const link = screen.getByRole('link', { name: /^Instagram/ });
            const externalText = screen.getByText(t('link.externalLink'));
            const newTabText = screen.queryByText(t('link.opensInNewTab'));

            expect(link).toHaveAttribute('rel', 'me');
            expect(link).toHaveAttribute('target', '_self');
            expect(externalText).toBeInTheDocument();
            expect(newTabText).not.toBeInTheDocument();
        });

        it('shows the external icon, hidden from screen readers', () => {
            render(<Link href="https://www.instagram.com/">Instagram</Link>);

            const link = screen.getByRole('link', { name: /^Instagram/ });
            // A hidden icon has no role or label to query it by.
            const icon = link.querySelector('svg');
            // Link's own wrapper, not Lucide's aria-hidden on the svg: a custom icon may not hide itself.
            const iconSlot = icon?.parentElement;

            expect(icon).not.toBeNull();
            expect(iconSlot).toHaveClass(css.icon);
            expect(iconSlot).toHaveAttribute('aria-hidden', 'true');
        });

        it('puts the external icon after the text at iconPosition end', () => {
            render(
                <Link href="https://www.instagram.com/" iconPosition="end">
                    Instagram
                </Link>,
            );

            const link = screen.getByRole('link', { name: /^Instagram/ });
            // A hidden icon has no role or label to query it by.
            const iconSlot = link.querySelector('svg')?.parentElement;

            expect(iconSlot?.previousSibling).toHaveProperty('textContent', 'Instagram');
        });

        it('shows a custom icon in place of the external icon', () => {
            render(
                <Link href="https://www.instagram.com/" icon={<svg data-testid="icon" />}>
                    Instagram
                </Link>,
            );

            const link = screen.getByRole('link', { name: /^Instagram/ });
            const icons = link.querySelectorAll('svg');
            const customIcon = screen.getByTestId('icon');

            expect(icons).toHaveLength(1);
            expect(icons[0]).toBe(customIcon);
            expect(customIcon.parentElement).toHaveAttribute('aria-hidden', 'true');
        });

        it('tells screen readers it is external and opens in a new tab', () => {
            render(<Link href="https://www.instagram.com/">Instagram</Link>);

            const link = screen.getByRole('link', { name: /^Instagram/ });
            const externalText = screen.getByText(t('link.externalLink'));
            const newTabText = screen.getByText(t('link.opensInNewTab'));

            /*
             * textContent, not the accessible name: jsdom's name drops the
             * spaces that keep the texts from running into each other.
             */
            expect(link.textContent).toBe(`Instagram ${t('link.externalLink')} ${t('link.opensInNewTab')}`);
            expect(externalText).toHaveClass('sr-only');
            expect(newTabText).toHaveClass('sr-only');
        });
    });

    describe('props only next/link knows', () => {
        it('go to next/link for an internal link', () => {
            render(
                <Link href="/" prefetch="auto">
                    Home
                </Link>,
            );

            const link = screen.getByRole('link', { name: 'Home' });

            expect(link).toHaveAttribute('data-next-link');
            expect(link).toHaveAttribute('prefetch', 'auto');
        });

        it.each([
            { title: 'an external link', props: { href: 'https://www.instagram.com/' } },
            { title: 'a mailto link', props: { href: 'mailto:info@example.com' } },
            { title: 'a nonNextLink', props: { href: '/', nonNextLink: true } },
            { title: 'a disabled link', props: { href: '/', disabled: true } },
        ] as const)('stay off the plain link of $title', ({ props }) => {
            const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

            render(
                <Link {...props} prefetch="auto" replace scroll={false} transitionTypes={['slide']} id="contact">
                    Contact
                </Link>,
            );

            const link = screen.getByRole('link', { name: /^Contact/ });

            expect(link).not.toHaveAttribute('prefetch');
            expect(link).not.toHaveAttribute('transitionTypes');
            expect(link).toHaveAttribute('id', 'contact');
            // React logs an error for a boolean on an attribute it doesn't know.
            expect(consoleError).not.toHaveBeenCalled();
        });
    });

    describe('icon position', () => {
        it('puts the icon before the text by default', () => {
            render(
                <Link href="/" icon={<svg data-testid="icon" />}>
                    Home
                </Link>,
            );

            const link = screen.getByRole('link', { name: 'Home' });
            const iconSlot = screen.getByTestId('icon').parentElement;

            expect(link.firstChild).toBe(iconSlot);
            expect(link.lastChild).not.toBe(iconSlot);
        });

        it('puts the icon after the text at iconPosition end', () => {
            render(
                <Link href="/" icon={<svg data-testid="icon" />} iconPosition="end">
                    Home
                </Link>,
            );

            const link = screen.getByRole('link', { name: 'Home' });
            const iconSlot = screen.getByTestId('icon').parentElement;

            expect(link.firstChild).not.toBe(iconSlot);
            expect(link.lastChild).toBe(iconSlot);
        });
    });

    describe('icon-only', () => {
        it('puts the external and new-tab warnings in its label instead of hidden texts', () => {
            render(<Link href="https://www.instagram.com/" iconOnly icon={<svg />} aria-label="Instagram" />);

            const link = screen.getByRole('link', {
                name: `Instagram ${t('link.externalLink')} ${t('link.opensInNewTab')}`,
            });

            expect(link.textContent).toBe('');
        });
    });

    describe('disabled', () => {
        it('stays a link, marked disabled and without a destination', () => {
            render(
                <Link href="/" disabled>
                    Home
                </Link>,
            );

            const link = screen.getByRole('link', { name: 'Home' });

            expect(link).toHaveAttribute('aria-disabled', 'true');
            expect(link).toHaveAttribute('data-disabled');
            expect(link).not.toHaveAttribute('href');
        });

        it('ignores clicks', async () => {
            const user = userEvent.setup();
            const onClick = jest.fn();
            render(
                <Link href="/" disabled onClick={onClick}>
                    Home
                </Link>,
            );

            const link = screen.getByRole('link', { name: 'Home' });
            await user.click(link);

            expect(onClick).not.toHaveBeenCalled();
        });

        it('is skipped when tabbing', async () => {
            const user = userEvent.setup();
            render(
                <Link href="/" disabled>
                    Home
                </Link>,
            );

            const link = screen.getByRole('link', { name: 'Home' });
            await user.tab();

            expect(link).not.toHaveFocus();
        });
    });

    it("has the reset and the consumer's class, but no look, with the unstyled variant", () => {
        render(
            <Link href="/" variant="unstyled" className="own-look">
                Home
            </Link>,
        );

        const link = screen.getByRole('link');

        expect(link).toHaveClass(css.unstyled, 'own-look');
        expect(link).not.toHaveClass(css.button);
    });

    it('has no icon-only square with the unstyled variant', () => {
        render(<Link href="/" variant="unstyled" iconOnly icon={<svg />} aria-label="Home" />);

        const link = screen.getByRole('link', { name: 'Home' });

        expect(link).toHaveClass(css.unstyled);
        expect(link).not.toHaveClass(css['icon-only']);
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <Link href="/">Home</Link>
                <Link href="/" disabled>
                    About
                </Link>
                <Link href="https://other-site.com" target="_blank">
                    Partner
                </Link>
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
