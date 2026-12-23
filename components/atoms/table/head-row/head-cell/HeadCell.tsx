import { clsx } from 'clsx';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import { resolveStateProps } from '@/utils/resolve-state-props';
import { Button } from '../../../button/Button';
import type { TableColumn } from '../../types/table-column';
import type { TableSortConfig } from '../../types/table-sort-config';
import type { Row } from '../../types/row';
import css from './HeadCell.module.scss';

type HeadCellProps<R extends Row, K extends string> = {
    column: TableColumn<R, K>;
    sortable?: TableSortConfig<R, K>;
    loading?: boolean;
};

export function HeadCell<R extends Row, K extends string = string>(props: Readonly<HeadCellProps<R, K>>) {
    const { column, sortable, loading } = props;
    const { header, headerSrOnly, sortableKey, width, minWidth, headerCellAttributes } = column;
    const { className, ...attributes } = headerCellAttributes ?? {};
    const { className: sortButtonClassName, ...sortButtonAttributes } =
        resolveStateProps({ props: sortableKey && sortable?.sortButtonAttributes, state: { column } }) ?? {};

    const activeDirection =
        sortableKey && sortable?.activeSortKey === sortableKey ? sortable.activeSortDirection : null;
    const nextDirection = activeDirection === 'ascending' ? 'descending' : 'ascending';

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
                <Button
                    variant="unstyled"
                    className={state =>
                        clsx(css['sort-button'], resolveStateClassName({ className: sortButtonClassName, state }))
                    }
                    disabled={loading}
                    focusableWhenDisabled
                    onClick={() => sortable.onSort({ sortKey: sortableKey, direction: nextDirection })}
                    {...sortButtonAttributes}
                >
                    {headerText}
                    {!activeDirection && <ArrowUpDown className={css['sort-icon']} />}
                    {activeDirection === 'ascending' && <ArrowUp className={clsx(css['sort-icon'], css.active)} />}
                    {activeDirection === 'descending' && <ArrowDown className={clsx(css['sort-icon'], css.active)} />}
                </Button>
            ) : (
                headerText
            )}
        </th>
    );
}
