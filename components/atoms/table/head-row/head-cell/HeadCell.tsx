import { clsx } from 'clsx';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import type { TableColumn } from '../../types/table-column';
import type { TableSortConfig } from '../../types/table-sort-config';
import type { Row } from '../../types/row';
import css from './HeadCell.module.scss';

type HeadCellProps<R extends Row, K extends string> = {
    column: TableColumn<R, K>;
    sortable?: TableSortConfig<K>;
};

export function HeadCell<R extends Row, K extends string = string>(props: Readonly<HeadCellProps<R, K>>) {
    const { column, sortable } = props;
    const { label, labelSrOnly, sortableKey, minWidth, headerCellAttributes } = column;
    const { className, style, ...attributes } = headerCellAttributes ?? {};

    const activeDirection =
        sortableKey && sortable?.activeSortKey === sortableKey ? sortable.activeSortDirection : null;
    const nextDirection = activeDirection === 'ascending' ? 'descending' : 'ascending';

    const labelText = <span className={clsx(css.label, labelSrOnly && 'sr-only')}>{label}</span>;

    return (
        <th
            role="columnheader"
            scope="col"
            aria-sort={activeDirection ?? undefined}
            className={clsx(css.cell, className)}
            style={{ minWidth, ...style }}
            {...attributes}
        >
            {sortable && sortableKey ? (
                <button
                    type="button"
                    className={css['sort-button']}
                    onClick={() => sortable.onSort({ sortKey: sortableKey, direction: nextDirection })}
                >
                    {labelText}
                    {!activeDirection && <ArrowUpDown className={css['sort-icon']} />}
                    {activeDirection === 'ascending' && <ArrowUp className={clsx(css['sort-icon'], css.active)} />}
                    {activeDirection === 'descending' && <ArrowDown className={clsx(css['sort-icon'], css.active)} />}
                </button>
            ) : (
                labelText
            )}
        </th>
    );
}
