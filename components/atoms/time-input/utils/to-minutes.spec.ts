import { describe, expect, it } from 'vitest';
import { toMinutes } from './to-minutes';

describe('toMinutes', () => {
    it('counts the minutes since midnight', () => {
        expect(toMinutes('09:30')).toBe(570);
    });

    it('counts midnight as 0', () => {
        expect(toMinutes('00:00')).toBe(0);
    });
});
