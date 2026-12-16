type ParseUrlOptions = {
    url: string;
    base?: URL;
    // Debug name for the error message
    name: string;
};

/**
 * A bad URL is a typo in our code or data: fail the build, but say which.
 * (try/catch rather than URL.canParse, which Safari only has from 17.)
 */
export function parseUrl(options: ParseUrlOptions) {
    const { url, base, name } = options;

    try {
        return new URL(url, base);
    } catch {
        throw new Error(`${name} "${url}" is not a valid URL`);
    }
}
