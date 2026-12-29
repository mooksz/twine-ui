'use client';

import { type ComponentProps, use } from 'react';
import css from './FilterPill.module.scss';
import { clsx } from 'clsx';
import { FilterPillGroupContext } from '@/components/atoms/filter-pill-group/filter-pill-group-context';
import { Pill } from '@/components/atoms/pill/Pill';
import { t } from '@/dictionary/dictionary';

type FilterPillProps = ComponentProps<typeof Pill> & {
    count?: number;
    countLabel?: (state: { count: number }) => string;
};

function getCountText(state: { count: number }) {
    const { count } = state;

    return count === 1 ? t('filterPill.countLabel.singular', { count }) : t('filterPill.countLabel.plural', { count });
}

export function FilterPill(props: Readonly<FilterPillProps>) {
    const group = use(FilterPillGroupContext);
    const { children, className, count, countLabel = group.countLabel ?? getCountText, ...rest } = props;

    return (
        <Pill className={clsx(css['filter-pill'], className)} {...rest}>
            {children}
            {count !== undefined && (
                <span className={css.count}>
                    <span aria-hidden="true">{count}</span>
                    <span className="sr-only">, {countLabel({ count })}</span>
                </span>
            )}
        </Pill>
    );
}
