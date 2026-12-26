// Generated from Pagination.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { runAxe } from '@/utils/run-axe';
import { dictionary } from '@/dictionary/dictionary';
import { Pagination } from './Pagination';
import css from './pagination-content/PaginationContent.module.scss';

const navigation = { pathname: '/products', search: '' };

jest.mock('next/navigation', () => ({
    __esModule: true,
    usePathname: () => navigation.pathname,
    useSearchParams: () => new URLSearchParams(navigation.search),
}));

describe('Pagination', () => {
    beforeEach(() => {
        jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: 'https://example.com' });
        navigation.search = '';
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('is a navigation landmark named by the dictionary', () => {
        render(<Pagination pageSize={10} totalItems={50} />);

        const paginationNavigation = screen.queryByRole('navigation', { name: dictionary('pagination.label') });

        expect(paginationNavigation).toBeInTheDocument();
    });

    it('marks the page in the URL as the current one', () => {
        navigation.search = 'page=3';
        render(<Pagination pageSize={10} totalItems={50} />);

        const currentPage = screen.getByRole('link', { name: dictionary('pagination.page', { page: 3 }) });

        expect(currentPage).toHaveAttribute('aria-current', 'page');
    });

    it('marks the first page as the current one when the URL has no page', () => {
        render(<Pagination pageSize={10} totalItems={50} />);

        const firstPage = screen.getByRole('link', { name: dictionary('pagination.page', { page: 1 }) });

        expect(firstPage).toHaveAttribute('aria-current', 'page');
    });

    it.each(['page=99', 'page=0', 'page=abc'])('marks no page as the current one with %s in the URL', search => {
        navigation.search = search;
        render(<Pagination pageSize={10} totalItems={50} />);

        const pageLinks = screen.getAllByRole('link');

        pageLinks.forEach(pageLink => expect(pageLink).not.toHaveAttribute('aria-current'));
    });

    it.each(['page=6', 'page=99', 'page=2.5'])('leaves previous and next out with %s in the URL', search => {
        navigation.search = search;
        render(<Pagination pageSize={10} totalItems={50} />);

        const previousLink = screen.queryByRole('link', { name: dictionary('pagination.previousPage') });
        const nextLink = screen.queryByRole('link', { name: dictionary('pagination.nextPage') });

        expect(previousLink).not.toBeInTheDocument();
        expect(nextLink).not.toBeInTheDocument();
    });

    it('links a page to the current URL with its page, keeping the other search params', () => {
        navigation.search = 'sort=price&page=3';
        render(<Pagination pageSize={10} totalItems={50} />);

        const fourthPage = screen.getByRole('link', { name: dictionary('pagination.page', { page: 4 }) });

        expect(fourthPage).toHaveAttribute('href', '/products?sort=price&page=4');
    });

    it('links the first page without a page param', () => {
        navigation.search = 'sort=price&page=3';
        render(<Pagination pageSize={10} totalItems={50} />);

        const firstPage = screen.getByRole('link', { name: dictionary('pagination.page', { page: 1 }) });

        expect(firstPage).toHaveAttribute('href', '/products?sort=price');
    });

    it('links the first page to the bare path when there are no other search params', () => {
        navigation.search = 'page=3';
        render(<Pagination pageSize={10} totalItems={50} />);

        const firstPage = screen.getByRole('link', { name: dictionary('pagination.page', { page: 1 }) });

        expect(firstPage).toHaveAttribute('href', '/products');
    });

    it('reads and writes its own param with queryKey, leaving the others alone', () => {
        navigation.search = 'page=2&reviews=3';
        render(<Pagination pageSize={10} totalItems={50} queryKey="reviews" />);

        const currentPage = screen.getByRole('link', { name: dictionary('pagination.page', { page: 3 }) });
        const fourthPage = screen.getByRole('link', { name: dictionary('pagination.page', { page: 4 }) });

        expect(currentPage).toHaveAttribute('aria-current', 'page');
        expect(fourthPage).toHaveAttribute('href', '/products?page=2&reviews=4');
    });

    it('links previous and next to the pages around the current one', () => {
        navigation.search = 'page=3';
        render(<Pagination pageSize={10} totalItems={50} />);

        const previousLink = screen.getByRole('link', { name: dictionary('pagination.previousPage') });
        const nextLink = screen.getByRole('link', { name: dictionary('pagination.nextPage') });

        expect(previousLink).toHaveAttribute('href', '/products?page=2');
        expect(nextLink).toHaveAttribute('href', '/products?page=4');
    });

    it('leaves previous out on the first page', () => {
        render(<Pagination pageSize={10} totalItems={50} />);

        const previousLink = screen.queryByRole('link', { name: dictionary('pagination.previousPage') });

        expect(previousLink).not.toBeInTheDocument();
    });

    it('leaves next out on the last page', () => {
        navigation.search = 'page=5';
        render(<Pagination pageSize={10} totalItems={50} />);

        const nextLink = screen.queryByRole('link', { name: dictionary('pagination.nextPage') });

        expect(nextLink).not.toBeInTheDocument();
    });

    it('shows an ellipsis for each run of left-out pages, hidden from screen readers', () => {
        navigation.search = 'page=10';
        render(<Pagination pageSize={10} totalItems={200} />);

        const listItems = screen.getAllByRole('listitem');

        expect(listItems).toHaveLength(7);
    });

    it('leaves the pages far from the current one out', () => {
        navigation.search = 'page=10';
        render(<Pagination pageSize={10} totalItems={200} />);

        const fifthPage = screen.queryByRole('link', { name: dictionary('pagination.page', { page: 5 }) });

        expect(fifthPage).not.toBeInTheDocument();
    });

    it('renders nothing when everything fits on one page', () => {
        render(<Pagination pageSize={10} totalItems={10} />);

        const paginationNavigation = screen.queryByRole('navigation');

        expect(paginationNavigation).not.toBeInTheDocument();
    });

    it('adds its className to the navigation', () => {
        render(<Pagination pageSize={10} totalItems={50} className="custom-pagination" />);

        const paginationNavigation = screen.getByRole('navigation');

        expect(paginationNavigation).toHaveClass(css.pagination, 'custom-pagination');
    });

    it('has no accessibility violations', async () => {
        render(<Pagination pageSize={10} totalItems={50} />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
