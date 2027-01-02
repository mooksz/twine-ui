// Generated from PaginationContent.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { DICTIONARIES } from '@/dictionary/dictionaries';
import { PaginationContent } from './PaginationContent';

const { t } = DICTIONARIES.en;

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

        const currentPage = screen.getByRole('link', { name: t('pagination.page', { page: 2 }) });

        expect(currentPage).toHaveAttribute('aria-current', 'page');
    });
});
