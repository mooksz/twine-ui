'use client';

import { ToggleGroup } from '@base-ui/react/toggle-group';
import css from './FilterPillGroup.module.scss';
import type { ReactNode } from 'react';
import { clsx } from 'clsx';
import { type FilterPillGroupCountLabelState, FilterPillGroupContext } from './filter-pill-group-context';
import type { OmitStrict } from '@/types/omit-strict';

type FilterPillGroupBaseUIProps = OmitStrict<
    Omit<ToggleGroup.Props<string>, 'className' | 'children'>,
    'render' | 'multiple'
>;

type FilterPillGroupProps = FilterPillGroupBaseUIProps & {
    label: string;
    countLabel?: (state: FilterPillGroupCountLabelState) => string;
    children: ReactNode;
    className?: string;
};

export function FilterPillGroup(props: Readonly<FilterPillGroupProps>) {
    const { label, countLabel, children, className, ...rest } = props;

    return (
        <FilterPillGroupContext value={{ countLabel }}>
            <ToggleGroup multiple aria-label={label} className={clsx(css['filter-pill-group'], className)} {...rest}>
                {children}
            </ToggleGroup>
        </FilterPillGroupContext>
    );
}
