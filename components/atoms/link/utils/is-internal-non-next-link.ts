// A URL scheme (RFC 3986): a letter, then letters, digits, + . or -, then ':'.
const SCHEME_REGEX = /^([a-z][a-z\d+.-]*):/i;
const WEB_SCHEMES = ['http', 'https'];

/**
 * Links that aren't a page for Next to route to: they open an app (mailto:,
 * tel:, sms:, whatsapp:, any non-web scheme) or jump within the current
 * page (#).
 */
export function isInternalNonNextLink(href: string) {
    if (href.startsWith('#')) return true;

    const scheme = SCHEME_REGEX.exec(href)?.[1].toLowerCase();

    return !!scheme && !WEB_SCHEMES.includes(scheme);
}
