import { describe, expect, it } from 'vitest';
import { toTime } from './to-time';

describe('toTime', () => {
    it('writes minutes since midnight as hours:minutes', () => {
        expect(toTime(1170)).toBe('19:30');
    });

    it('pads single-digit hours and minutes with a zero', () => {
        expect(toTime(65)).toBe('01:05');
    });
});
