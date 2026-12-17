// Generated from is-current-page.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import type { Route } from 'next';
import { describe, expect, it } from '@jest/globals';
import type { NavigationGroup } from '@/types/navigation';
import { isCurrentPage } from './is-current-page';

const ABOUT_LINK = { label: 'About', href: '/about' as Route };

const PRODUCTS_GROUP: NavigationGroup = {
    label: 'Products',
    items: [
        { label: 'All products', href: '/products' as Route },
        { label: 'Shoes', href: '/products/shoes' as Route },
    ],
};

describe('isCurrentPage', () => {
    it('is true for a link whose href is the current path', () => {
        const isCurrent = isCurrentPage({ item: ABOUT_LINK, pathname: '/about' });

        expect(isCurrent).toBe(true);
    });

    it("is false for a link whose href isn't the current path", () => {
        const isCurrent = isCurrentPage({ item: ABOUT_LINK, pathname: '/contact' });

        expect(isCurrent).toBe(false);
    });

    it('is false for a link to a parent of the current path', () => {
        const isCurrent = isCurrentPage({ item: ABOUT_LINK, pathname: '/about/team' });

        expect(isCurrent).toBe(false);
    });

    it('is true for a group that holds a link to the current path', () => {
        const isCurrent = isCurrentPage({ item: PRODUCTS_GROUP, pathname: '/products/shoes' });

        expect(isCurrent).toBe(true);
    });

    it("is false for a group that doesn't hold a link to the current path", () => {
        const isCurrent = isCurrentPage({ item: PRODUCTS_GROUP, pathname: '/about' });

        expect(isCurrent).toBe(false);
    });
});
