// Generated from get-pagination-items.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { describe, expect, it } from '@jest/globals';
import { getPaginationItems } from './get-pagination-items';

describe('getPaginationItems', () => {
    it('shows every page when there are few', () => {
        expect(getPaginationItems({ page: 2, pageCount: 5, siblingCount: 1 })).toEqual([1, 2, 3, 4, 5]);
    });

    it('shows the first, the last and the pages around the current one, with an ellipsis before and after them', () => {
        expect(getPaginationItems({ page: 10, pageCount: 20, siblingCount: 1 })).toEqual([
            1,
            'start-ellipsis',
            9,
            10,
            11,
            'end-ellipsis',
            20,
        ]);
    });

    it('leaves out only the pages after the current one when the first page is current', () => {
        expect(getPaginationItems({ page: 1, pageCount: 20, siblingCount: 1 })).toEqual([1, 2, 'end-ellipsis', 20]);
    });

    it('leaves out only the pages before the current one when the last page is current', () => {
        expect(getPaginationItems({ page: 20, pageCount: 20, siblingCount: 1 })).toEqual([1, 'start-ellipsis', 19, 20]);
    });

    it('shows a single left-out page instead of an ellipsis', () => {
        expect(getPaginationItems({ page: 4, pageCount: 20, siblingCount: 1 })).toEqual([
            1,
            2,
            3,
            4,
            5,
            'end-ellipsis',
            20,
        ]);
    });

    it('shows siblingCount pages on each side of the current one', () => {
        expect(getPaginationItems({ page: 10, pageCount: 20, siblingCount: 2 })).toEqual([
            1,
            'start-ellipsis',
            8,
            9,
            10,
            11,
            12,
            'end-ellipsis',
            20,
        ]);
    });

    it('shows the one page when there is only one', () => {
        expect(getPaginationItems({ page: 1, pageCount: 1, siblingCount: 1 })).toEqual([1]);
    });

    it('shows only the first and the last page around one ellipsis when the page is past the last', () => {
        expect(getPaginationItems({ page: 1000, pageCount: 20, siblingCount: 1 })).toEqual([1, 'start-ellipsis', 20]);
    });
});
