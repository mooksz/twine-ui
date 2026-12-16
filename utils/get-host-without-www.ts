/**
 * The host (with its port) minus a leading www, so the apex and www
 * addresses of a site compare equal.
 */
export function getHostWithoutWww(url: URL) {
    return url.host.replace(/^www\./, '');
}
