// Generated from list-formatter.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { describe, expect, it } from '@jest/globals';
import { listFormatter } from './list-formatter';

describe('listFormatter', () => {
    it('lists the items in the locale', () => {
        expect(listFormatter('en').format(['a', 'b', 'c'])).toBe('a, b, and c');
    });
});
