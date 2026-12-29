// Generated from get-target.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { getTarget } from './get-target';

describe('getTarget', () => {
    it('opens an external link in a new tab by default', () => {
        expect(getTarget(undefined, true)).toBe('_blank');
    });

    it('gives an internal link no target by default', () => {
        expect(getTarget(undefined, false)).toBeUndefined();
    });

    it.each([true, false])('keeps its own target when isExternalLink is %s', isExternalLink => {
        expect(getTarget('_self', isExternalLink)).toBe('_self');
    });
});
