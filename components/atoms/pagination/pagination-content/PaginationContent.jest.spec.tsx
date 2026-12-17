// Generated from PaginationContent.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from '@jest/globals';
import { dictionary } from '@/dictionary/dictionary';
import { PaginationContent } from './PaginationContent';

jest.mock('next/navigation', () => ({
    __esModule: true,
    usePathname: () => '/products',
    useSearchParams: () => new URLSearchParams('page=2'),
}));

describe('PaginationContent', () => {
    beforeEach(() => {
        jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: 'https://example.com' });
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('marks the page in the URL as the current one', () => {
        render(<PaginationContent pageSize={10} totalItems={50} />);

        const currentPage = screen.getByRole('link', { name: dictionary('pagination.page', { page: 2 }) });

        expect(currentPage).toHaveAttribute('aria-current', 'page');
    });
});
