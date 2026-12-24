import type { Route } from 'next';
import { useRouter } from 'next/navigation';
import { isObject } from '@/utils/is-object';
import type { TableSortChange, TableSortUrlState } from '../../types/table-sort-config';

type UseTableSortOptions<K extends string> = {
    urlState?: TableSortUrlState;
    onSort?: (change: TableSortChange<K>) => void;
};

export function useTableSort<K extends string>(options: UseTableSortOptions<K>) {
    const { urlState, onSort } = options;
    const router = useRouter();

    function saveSortInUrl(change: TableSortChange<K>) {
        const {
            refreshPage,
            sortByParam = 'sortBy',
            sortDirectionParam = 'sortDirection',
        } = isObject(urlState) ? urlState : {};
        const url = new URL(window.location.href);

        url.searchParams.set(sortByParam, change.sortKey);
        url.searchParams.set(sortDirectionParam, change.direction);

        if (refreshPage) {
            // Without the pathname: that has Next.js's basePath in it, which the router would add again.
            router.replace(`${url.search}${url.hash}` as Route, { scroll: false });
            return;
        }

        window.history.replaceState(null, '', url);
    }

    function sort(change: TableSortChange<K>) {
        if (urlState) saveSortInUrl(change);

        onSort?.(change);
    }

    return { sort };
}
