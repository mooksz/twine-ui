'use client';

import { clsx } from 'clsx';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import type { ReactNode } from 'react';
import type { SortDirection } from '@/types/sort-direction';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import { Button } from '../../../../button/Button';
import { useTableSort } from '../../../hooks/use-table-sort/use-table-sort';
import type { TableSortButtonAttributes, TableSortChange, TableSortUrlState } from '../../../types/table-sort-config';
import css from './SortButton.module.scss';

type SortButtonProps<K extends string> = {
    sortKey: K;
    /** `null` when the table isn't sorted by this column. */
    activeDirection: SortDirection | null;
    urlState?: TableSortUrlState;
    onSort?: (change: TableSortChange<K>) => void;
    loading?: boolean;
    attributes?: TableSortButtonAttributes;
    children: ReactNode;
};

export function SortButton<K extends string>(props: Readonly<SortButtonProps<K>>) {
    const { sortKey, activeDirection, urlState, onSort, loading, attributes, children } = props;
    const { className, ...buttonAttributes } = attributes ?? {};
    const { sort } = useTableSort({ urlState, onSort });

    const nextDirection = activeDirection === 'ascending' ? 'descending' : 'ascending';

    return (
        <Button
            variant="unstyled"
            className={state => clsx(css['sort-button'], resolveStateClassName({ className, state }))}
            disabled={loading}
            focusableWhenDisabled
            onClick={() => sort({ sortKey, direction: nextDirection })}
            {...buttonAttributes}
        >
            {children}
            {!activeDirection && <ArrowUpDown className={css['sort-icon']} />}
            {activeDirection === 'ascending' && <ArrowUp className={clsx(css['sort-icon'], css.active)} />}
            {activeDirection === 'descending' && <ArrowDown className={clsx(css['sort-icon'], css.active)} />}
        </Button>
    );
}
