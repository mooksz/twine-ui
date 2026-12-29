// Generated from get-rel.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { getRel } from './get-rel';

describe('getRel', () => {
    it('gives an external link a safe rel by default', () => {
        expect(getRel(undefined, true)).toBe('external noopener noreferrer');
    });

    it('gives an internal link no rel by default', () => {
        expect(getRel(undefined, false)).toBeUndefined();
    });

    it.each([true, false])('keeps its own rel when isExternalLink is %s', isExternalLink => {
        expect(getRel('nofollow', isExternalLink)).toBe('nofollow');
    });
});
