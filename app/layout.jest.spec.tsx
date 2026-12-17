// Generated from layout.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { screen } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it } from '@jest/globals';
import { WEB_APP } from '@consts/web-app';
import { dictionary } from '@/dictionary/dictionary';
import RootLayout, { metadata, viewport } from './layout';

describe('RootLayout metadata', () => {
    it('titles pages as "page | site", and the home page with the site name alone', () => {
        expect(metadata.title).toEqual({ template: `%s | ${WEB_APP.name}`, default: WEB_APP.name });
    });

    it('colors the browser UI with the web app theme color', () => {
        expect(viewport.themeColor).toBe(WEB_APP.themeColor);
    });
});

describe('RootLayout', () => {
    beforeEach(() => {
        jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: 'https://example.com' });
    });

    afterEach(() => {
        jest.restoreAllMocks();
        document.body.innerHTML = '';
    });

    function renderRootLayout() {
        const markup = renderToStaticMarkup(
            <RootLayout params={Promise.resolve({})}>
                <p>Page</p>
            </RootLayout>,
        );
        document.body.innerHTML = markup;
    }

    it('starts with the skip link to the main content', () => {
        renderRootLayout();

        const skipLink = screen.getByRole('link', { name: dictionary('skipLink.label') });
        const main = screen.getByRole('main');

        expect(document.body.firstElementChild).toBe(skipLink);
        expect(skipLink).toHaveAttribute('href', `#${main.id}`);
    });

    it('renders the Header between the skip link and the main content', () => {
        renderRootLayout();

        const skipLink = screen.getByRole('link', { name: dictionary('skipLink.label') });
        const header = screen.getByRole('banner');
        const main = screen.getByRole('main');

        expect(skipLink.nextElementSibling).toBe(header);
        expect(header.nextElementSibling).toBe(main);
    });

    it('renders the page inside the main content', () => {
        renderRootLayout();

        const main = screen.getByRole('main');
        const page = screen.getByText('Page');

        expect(main).toContainElement(page);
    });

    it('renders the Footer after the main content', () => {
        renderRootLayout();

        const main = screen.getByRole('main');
        const footer = screen.getByRole('contentinfo');

        expect(main.nextElementSibling).toBe(footer);
    });
});
