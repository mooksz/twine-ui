import { type ComponentProps, Suspense } from 'react';
import { PaginationContent } from './pagination-content/PaginationContent';

type PaginationProps = ComponentProps<typeof PaginationContent>;

/**
 * Has its own Suspense boundary, so a page using it doesn't need one: Next.js fails to build a
 * statically rendered page that calls useSearchParams outside a boundary.
 */
export function Pagination(props: Readonly<PaginationProps>) {
    return (
        <Suspense>
            <PaginationContent {...props} />
        </Suspense>
    );
}
