// Generated from get-masonry-row-span.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { describe, expect, it } from '@jest/globals';
import { getMasonryRowSpan } from './get-masonry-row-span';

describe('getMasonryRowSpan', () => {
    it('spans 100 rows for a square image, plus 5 for the gap below it', () => {
        expect(getMasonryRowSpan({ width: 600, height: 600 })).toBe(105);
    });

    it('spans 150 rows for a portrait image, plus 5 for the gap below it', () => {
        expect(getMasonryRowSpan({ width: 600, height: 900 })).toBe(155);
    });

    it('rounds to whole rows', () => {
        expect(getMasonryRowSpan({ width: 900, height: 600 })).toBe(72);
    });
});
