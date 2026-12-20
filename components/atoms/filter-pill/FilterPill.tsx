'use client';

import { type ComponentProps, use } from 'react';
import css from './FilterPill.module.scss';
import { clsx } from 'clsx';
import {
    type CountLabel,
    FilterPillGroupContext,
} from '@/components/atoms/filter-pill-group/filter-pill-group-context';
import { Pill } from '@/components/atoms/pill/Pill';
import { dictionary } from '@/dictionary/dictionary';
import { isFunc } from '@/utils/is-func';

type FilterPillProps = ComponentProps<typeof Pill> & {
    count?: number;
    countLabel?: CountLabel;
};

function getCountText(count: number, countLabel: CountLabel | undefined) {
    if (isFunc(countLabel)) return countLabel(count);
    if (countLabel !== undefined) return countLabel;

    return count === 1 ? dictionary('filterPill.result', { count }) : dictionary('filterPill.results', { count });
}

export function FilterPill(props: Readonly<FilterPillProps>) {
    const { children, className, count, countLabel, ...rest } = props;
    const group = use(FilterPillGroupContext);

    return (
        <Pill className={clsx(css['filter-pill'], className)} {...rest}>
            {children}
            {count !== undefined && (
                <span className={css.count}>
                    <span aria-hidden="true">{count}</span>
                    <span className="sr-only">, {getCountText(count, countLabel ?? group.countLabel)}</span>
                </span>
            )}
        </Pill>
    );
}
