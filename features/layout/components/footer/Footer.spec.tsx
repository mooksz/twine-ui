import { render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { WEB_APP } from '@/consts/web-app';
import { dictionary } from '@/dictionary/dictionary';
import { LayoutProvider } from '@/providers/layout-provider/LayoutProvider';
import { Footer } from './Footer';

describe('Footer', () => {
    beforeEach(() => {
        vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://example.com');
    });

    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('is the page’s contentinfo landmark', () => {
        render(<Footer />, { wrapper: LayoutProvider });

        const footer = screen.queryByRole('contentinfo');

        expect(footer).toBeInTheDocument();
    });

    it('links its logo to the homepage', () => {
        render(<Footer />, { wrapper: LayoutProvider });

        const logo = screen.getByRole('link', { name: WEB_APP.name });

        expect(logo).toHaveAttribute('href', '/');
    });

    it('separates the logo and socials from the links below', () => {
        render(<Footer />, { wrapper: LayoutProvider });

        const separator = screen.queryByRole('separator');

        expect(separator).toBeInTheDocument();
    });

    it('links to the legal pages and contact in its navigation', () => {
        render(<Footer />, { wrapper: LayoutProvider });

        const navigation = screen.getByRole('navigation', { name: dictionary('footer.legalNavigation') });
        const termsLink = within(navigation).getByRole('link', {
            name: dictionary('footer.legalLinks.termsAndConditions'),
        });
        const privacyLink = within(navigation).getByRole('link', {
            name: dictionary('footer.legalLinks.privacyPolicy'),
        });
        const cookieLink = within(navigation).getByRole('link', { name: dictionary('footer.legalLinks.cookiePolicy') });
        const contactLink = within(navigation).getByRole('link', { name: dictionary('footer.legalLinks.contact') });

        expect(termsLink).toHaveAttribute('href', '/terms-and-conditions');
        expect(privacyLink).toHaveAttribute('href', '/privacy-policy');
        expect(cookieLink).toHaveAttribute('href', '/cookie-policy');
        expect(contactLink).toHaveAttribute('href', '/contact');
    });

    it('links to the social media accounts, each named after its network', () => {
        render(<Footer />, { wrapper: LayoutProvider });

        const externalWarnings = `${dictionary('link.externalLink')} ${dictionary('link.opensInNewTab')}`;
        const instagramLink = screen.getByRole('link', {
            name: `${dictionary('socials.instagram')} ${externalWarnings}`,
        });
        const tiktokLink = screen.getByRole('link', {
            name: `${dictionary('socials.tiktok')} ${externalWarnings}`,
        });
        const facebookLink = screen.getByRole('link', {
            name: `${dictionary('socials.facebook')} ${externalWarnings}`,
        });

        expect(instagramLink).toHaveAttribute('href', expect.stringMatching(/^https:\/\/www\.instagram\.com\/./));
        expect(tiktokLink).toHaveAttribute('href', expect.stringMatching(/^https:\/\/www\.tiktok\.com\/@./));
        expect(facebookLink).toHaveAttribute('href', expect.stringMatching(/^https:\/\/www\.facebook\.com\/./));
    });

    it('offers to call, mail or WhatsApp', () => {
        render(<Footer />, { wrapper: LayoutProvider });

        const callLink = screen.getByRole('link', { name: dictionary('contactActions.call') });
        const mailLink = screen.getByRole('link', { name: dictionary('contactActions.mail') });
        // A prefix: jsdom's name drops the spaces before Link's external warnings.
        const whatsAppLink = screen.getByRole('link', {
            name: new RegExp(`^${dictionary('contactActions.whatsApp')}`),
        });

        expect(callLink).toHaveAttribute('href', expect.stringMatching(/^tel:/));
        expect(mailLink).toHaveAttribute('href', expect.stringMatching(/^mailto:/));
        expect(whatsAppLink).toHaveAttribute('href', expect.stringMatching(/^https:\/\/wa\.me\//));
    });
});
