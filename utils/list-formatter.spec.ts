import { describe, expect, it } from 'vitest';
import { listFormatter } from './list-formatter';

describe('listFormatter', () => {
    it('lists the items in the locale', () => {
        expect(listFormatter('en').format(['a', 'b', 'c'])).toBe('a, b, and c');
    });
});
