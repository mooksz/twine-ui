// Generated from parse-url.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { describe, expect, it } from '@jest/globals';
import { parseUrl } from './parse-url';

describe('parseUrl', () => {
    it('resolves a relative URL against its base', () => {
        const url = parseUrl({ url: '/about', base: new URL('https://example.com'), name: 'Link href' });

        expect(url.href).toBe('https://example.com/about');
    });

    it('names the value when it is not a valid URL', () => {
        expect(() => parseUrl({ url: 'example.com', name: 'NEXT_PUBLIC_SITE_URL' })).toThrow(
            'NEXT_PUBLIC_SITE_URL "example.com" is not a valid URL',
        );
    });
});
