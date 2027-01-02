'use client';

import { type ComponentProps, use } from 'react';
import css from './FilterPill.module.scss';
import { clsx } from 'clsx';
import { FilterPillGroupContext } from '@/components/atoms/filter-pill-group/filter-pill-group-context';
import { Pill } from '@/components/atoms/pill/Pill';
import { t } from '@/dictionary/dictionary';

type FilterPillCountLabelState = { count: number };

type FilterPillProps = ComponentProps<typeof Pill> & {
    count?: number;
    countLabel?: (state: FilterPillCountLabelState) => string;
};

type GetCountTextOptions = {
    count: number;
    countLabel: FilterPillProps['countLabel'];
    groupCountLabel: FilterPillProps['countLabel'];
};

function getCountText(options: GetCountTextOptions) {
    const { count, countLabel, groupCountLabel } = options;

    if (countLabel) return countLabel({ count });
    if (groupCountLabel) return groupCountLabel({ count });

    return count === 1 ? t('filterPill.countLabel.singular', { count }) : t('filterPill.countLabel.plural', { count });
}

export function FilterPill(props: Readonly<FilterPillProps>) {
    const { children, className, count, countLabel, ...rest } = props;
    const { countLabel: groupCountLabel } = use(FilterPillGroupContext);

    return (
        <Pill className={clsx(css['filter-pill'], className)} {...rest}>
            {children}
            {count !== undefined && (
                <span className={css.count}>
                    <span aria-hidden="true">{count}</span>
                    <span className="sr-only">, {getCountText({ count, countLabel, groupCountLabel })}</span>
                </span>
            )}
        </Pill>
    );
}
