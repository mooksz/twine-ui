// Generated from number-formatter.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { describe, expect, it } from '@jest/globals';
import { numberFormatter } from './number-formatter';

describe('numberFormatter', () => {
    it('formats a number in the locale', () => {
        expect(numberFormatter('en').format(1234.5)).toBe('1,234.5');
    });
});
