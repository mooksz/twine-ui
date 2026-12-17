// Generated from to-time.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { describe, expect, it } from '@jest/globals';
import { toTime } from './to-time';

describe('toTime', () => {
    it('writes minutes since midnight as hours:minutes', () => {
        expect(toTime(1170)).toBe('19:30');
    });

    it('pads single-digit hours and minutes with a zero', () => {
        expect(toTime(65)).toBe('01:05');
    });
});
