import { describe, expect, it } from 'vitest';
import { numberFormatter } from './number-formatter';

describe('numberFormatter', () => {
    it('formats a number in the locale', () => {
        expect(numberFormatter('en').format(1234.5)).toBe('1,234.5');
    });
});
