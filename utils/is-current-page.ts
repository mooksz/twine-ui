import type { NavigationItem } from '@/types/navigation';

type IsCurrentPageOptions = {
    item: NavigationItem;
    pathname: string;
};

export function isCurrentPage(options: IsCurrentPageOptions): boolean {
    const { item, pathname } = options;

    if ('items' in item) return item.items.some(groupLink => isCurrentPage({ item: groupLink, pathname }));

    return item.href === pathname;
}
