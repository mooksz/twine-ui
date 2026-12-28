import { clsx } from 'clsx';
import { resolveStateProps } from '@/utils/resolve-state-props';
import type { TableColumn } from '../../types/table-column';
import type { TableSortConfig } from '../../types/table-sort-config';
import type { Row } from '../../types/row';
import { SortButton } from './sort-button/SortButton';
import css from './HeadCell.module.scss';

type HeadCellProps<R extends Row, K extends string> = {
    column: TableColumn<R, K>;
    sortable?: TableSortConfig<R, K>;
    loading?: boolean;
};

export function HeadCell<R extends Row, K extends string = string>(props: Readonly<HeadCellProps<R, K>>) {
    const { column, sortable, loading } = props;
    const { header, headerSrOnly, sortableKey, sortLabels, width, minWidth, headerCellAttributes } = column;
    const { className, ...attributes } = headerCellAttributes ?? {};

    const activeDirection =
        sortableKey && sortable?.activeSortKey === sortableKey ? sortable.activeSortDirection : null;

    const headerText = <span className={clsx(css['header-text'], headerSrOnly && 'sr-only')}>{header}</span>;

    return (
        <th
            role="columnheader"
            scope="col"
            aria-sort={activeDirection ?? undefined}
            className={clsx(css.cell, loading && css.loading, className)}
            data-column-width={width}
            data-column-min-width={minWidth}
            {...attributes}
        >
            {sortable && sortableKey ? (
                <SortButton
                    sortKey={sortableKey}
                    activeDirection={activeDirection}
                    sortLabels={sortLabels}
                    urlState={sortable.urlState}
                    onSort={sortable.onSort}
                    loading={loading}
                    attributes={resolveStateProps({ props: sortable.sortButtonAttributes, state: { column } })}
                >
                    {headerText}
                </SortButton>
            ) : (
                headerText
            )}
        </th>
    );
}
