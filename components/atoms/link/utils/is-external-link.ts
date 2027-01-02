import { parseUrl } from '@utils/parse-url';

const WEB_PROTOCOLS = new Set(['http:', 'https:']);

/**
 * The host (with its port) minus a leading www, so the apex and www
 * addresses of a site compare equal.
 */
function getHostWithoutWww(url: URL) {
    const { host } = url;

    return host.replace(/^www\./, '');
}

/**
 * External means: leads to another website. Relative hrefs resolve against
 * our own site, so only an absolute URL to another host is external; every
 * address of our own site (http or https, apex or www) counts as ours.
 * Non-web links (mailto:, tel:) open an app, not a site, so they aren't.
 */
export function isExternalLink(href: string) {
    const siteUrlEnv = process.env.NEXT_PUBLIC_SITE_URL;

    /*
     * Inlined at build time and used while prerendering, so every build needs
     * it (.env.local locally). Fail loudly rather than guess.
     */
    if (!siteUrlEnv) throw new Error('NEXT_PUBLIC_SITE_URL is not set');

    const siteUrl = parseUrl({ url: siteUrlEnv, name: 'NEXT_PUBLIC_SITE_URL' });
    const resolvedHref = parseUrl({ url: href, base: siteUrl, name: 'Link href' });

    if (!WEB_PROTOCOLS.has(resolvedHref.protocol)) return false;

    return getHostWithoutWww(resolvedHref) !== getHostWithoutWww(siteUrl);
}
