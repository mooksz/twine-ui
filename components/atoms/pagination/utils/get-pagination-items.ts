type GetPaginationItemsOptions = {
    page: number;
    pageCount: number;
    siblingCount: number;
};

type PaginationItem = number | 'start-ellipsis' | 'end-ellipsis';

export function getPaginationItems(options: GetPaginationItemsOptions) {
    const { page, pageCount, siblingCount } = options;

    const shownPages = Array.from({ length: pageCount }, (_, index) => index + 1).filter(
        candidate => candidate === 1 || candidate === pageCount || Math.abs(candidate - page) <= siblingCount,
    );

    return shownPages.flatMap<PaginationItem>((shownPage, index) => {
        const previousPage = shownPages[index - 1];

        if (previousPage === undefined || shownPage - previousPage === 1) return [shownPage];

        if (shownPage - previousPage === 2) return [previousPage + 1, shownPage];

        return [shownPage <= page ? 'start-ellipsis' : 'end-ellipsis', shownPage];
    });
}
