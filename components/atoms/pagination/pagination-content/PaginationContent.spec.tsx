import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getDictionary } from '@/utils/get-dictionary';
import { PaginationContent } from './PaginationContent';

const { t } = getDictionary();

vi.mock('next/navigation', () => ({
    usePathname: () => '/products',
    useSearchParams: () => new URLSearchParams('page=2'),
}));

describe('PaginationContent', () => {
    beforeEach(() => {
        vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://example.com');
    });

    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('marks the page in the URL as the current one', () => {
        render(<PaginationContent pageSize={10} totalItems={50} />);

        const currentPage = screen.getByRole('link', { name: t('pagination.page', { page: 2 }) });

        expect(currentPage).toHaveAttribute('aria-current', 'page');
    });
});
