'use client';

import { ToggleGroup } from '@base-ui/react/toggle-group';
import css from './FilterPillGroup.module.scss';
import type { ReactNode } from 'react';
import { clsx } from 'clsx';
import type { WithoutStyle } from '@/types/without-style';
import { type CountLabel, FilterPillGroupContext } from './filter-pill-group-context';

type FilterPillGroupBaseUIProps = Omit<
    WithoutStyle<ToggleGroup.Props<string>>,
    'className' | 'children' | 'render' | 'multiple'
>;

type FilterPillGroupProps = FilterPillGroupBaseUIProps & {
    label: string;
    countLabel?: CountLabel;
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
