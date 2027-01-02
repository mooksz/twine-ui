// Generated from is-external-link.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { isExternalLink } from './is-external-link';

describe('isExternalLink', () => {
    beforeEach(() => {
        jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: 'https://example.com' });
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('treats an absolute URL to our own site as internal', () => {
        expect(isExternalLink('https://example.com/contact')).toBe(false);
    });

    it('treats an absolute URL to our www subdomain as internal', () => {
        expect(isExternalLink('https://www.example.com/contact')).toBe(false);
    });

    it.each(['http://example.com/contact', 'http://www.example.com/contact'])(
        'treats the plain-http URL %s to our own site as internal',
        href => {
            expect(isExternalLink(href)).toBe(false);
        },
    );

    it('treats our own URL as internal when the site URL is the www one', () => {
        jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: 'https://www.example.com' });

        expect(isExternalLink('https://example.com/contact')).toBe(false);
    });

    it.each(['/about', 'about', '?page=2', '#intro'])('treats the relative href %s as internal', href => {
        expect(isExternalLink(href)).toBe(false);
    });

    it('treats a URL to another site as external', () => {
        expect(isExternalLink('https://www.instagram.com/example')).toBe(true);
    });

    it('treats a protocol-relative URL to another site as external', () => {
        expect(isExternalLink('//www.instagram.com/example')).toBe(true);
    });

    it('treats an absolute URL to the test site as external on the production site', () => {
        expect(isExternalLink('https://test.example.com/contact')).toBe(true);
    });

    it('treats an absolute URL to the test site as internal on the test site', () => {
        jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: 'https://test.example.com' });

        expect(isExternalLink('https://test.example.com/contact')).toBe(false);
    });

    it('treats an absolute URL to production as external on the test site', () => {
        jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: 'https://test.example.com' });

        expect(isExternalLink('https://example.com/contact')).toBe(true);
    });

    it('treats an absolute URL to another port as external', () => {
        jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: 'http://localhost:3000' });

        expect(isExternalLink('http://localhost:3000/contact')).toBe(false);
        expect(isExternalLink('http://localhost:6006/contact')).toBe(true);
    });

    it('names the missing variable when the site URL is not set', () => {
        jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: undefined });

        expect(() => isExternalLink('/about')).toThrow('NEXT_PUBLIC_SITE_URL is not set');
    });

    it('names the href when it is not a valid URL', () => {
        expect(() => isExternalLink('https://')).toThrow('Link href "https://" is not a valid URL');
    });

    it('names the variable when the site URL is not a valid URL', () => {
        jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: 'example.com' });

        expect(() => isExternalLink('/about')).toThrow('NEXT_PUBLIC_SITE_URL "example.com" is not a valid URL');
    });

    it.each(['mailto:info@example.com', 'tel:+15555550100'])('does not treat %s as external', href => {
        expect(isExternalLink(href)).toBe(false);
    });
});
