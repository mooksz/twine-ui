'use client';

import type { ComponentProps } from 'react';
import type { Route } from 'next';
import { usePathname, useSearchParams } from 'next/navigation';
import { ChevronLeft, ChevronRight, Ellipsis } from 'lucide-react';
import { clsx } from 'clsx';
import { Link } from '@/components/atoms/link/Link';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import { getPaginationItems } from '../utils/get-pagination-items';
import css from './PaginationContent.module.scss';
import type { OmitStrict } from '@/types/omit-strict';

type PaginationContentProps = OmitStrict<ComponentProps<'nav'>, 'children'> & {
    pageSize: number;
    totalItems: number;
    /** The search param that holds the page, so several Paginations can share a URL. */
    queryKey?: string;
};

export function PaginationContent(props: Readonly<PaginationContentProps>) {
    const { t } = useDictionary();
    const {
        pageSize,
        totalItems,
        queryKey = 'page',
        'aria-label': ariaLabel = t('pagination.label'),
        className,
        ...rest
    } = props;

    const pathname = usePathname();

    const searchParams = useSearchParams();

    const pageCount = Math.ceil(totalItems / pageSize);

    if (pageCount <= 1) return null;

    const currentPage = Number(searchParams.get(queryKey) ?? 1);

    const currentPageExists = Number.isInteger(currentPage) && currentPage >= 1 && currentPage <= pageCount;

    function getPageHref(page: number) {
        const pageSearchParams = new URLSearchParams(searchParams);

        if (page === 1) pageSearchParams.delete(queryKey);
        else pageSearchParams.set(queryKey, String(page));

        const search = pageSearchParams.toString();

        return (search ? `${pathname}?${search}` : pathname) as Route;
    }

    const items = getPaginationItems({ page: currentPage, pageCount, siblingCount: 1 });

    return (
        <nav aria-label={ariaLabel} className={clsx(css.pagination, className)} {...rest}>
            <ul className={css.list}>
                {currentPageExists && currentPage > 1 && (
                    <li>
                        <Link
                            href={getPageHref(currentPage - 1)}
                            variant="tertiary"
                            icon={<ChevronLeft />}
                            aria-label={t('pagination.previousPage')}
                        >
                            <span className={css['step-text']}>{t('pagination.previous')}</span>
                        </Link>
                    </li>
                )}
                {items.map(item =>
                    typeof item === 'string' ? (
                        <li key={item} className={css.ellipsis} aria-hidden="true">
                            <Ellipsis />
                        </li>
                    ) : (
                        <li key={item}>
                            <Link
                                href={getPageHref(item)}
                                variant={item === currentPage ? 'secondary' : 'tertiary'}
                                aria-label={t('pagination.page', { page: item })}
                                aria-current={item === currentPage ? 'page' : undefined}
                            >
                                {item}
                            </Link>
                        </li>
                    ),
                )}
                {currentPageExists && currentPage < pageCount && (
                    <li>
                        <Link
                            href={getPageHref(currentPage + 1)}
                            variant="tertiary"
                            icon={<ChevronRight />}
                            iconPosition="end"
                            aria-label={t('pagination.nextPage')}
                        >
                            <span className={css['step-text']}>{t('pagination.next')}</span>
                        </Link>
                    </li>
                )}
            </ul>
        </nav>
    );
}
