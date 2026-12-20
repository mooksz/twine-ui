// Generated from is-func.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { isFunc } from './is-func';

describe('isFunc', () => {
    it('returns true for a function', () => {
        expect(isFunc(() => 'tea')).toBe(true);
    });

    it.each([undefined, null, 'tea', 1, {}, []])('returns false for %j', value => {
        expect(isFunc(value)).toBe(false);
    });
});
