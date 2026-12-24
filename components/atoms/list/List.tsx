'use client';

import type { ComponentProps, ReactNode } from 'react';
import css from './List.module.scss';
import { clsx } from 'clsx';
import type { WithoutStyle } from '@/types/without-style';
import { ListContext } from './list-context';

type UnorderedListProps = WithoutStyle<ComponentProps<'ul'>> & {
    ordered?: false;
    marker?: 'bullet' | 'check';
};

type OrderedListProps = WithoutStyle<ComponentProps<'ol'>> & {
    ordered: true;
    marker?: never;
};

type ListElementProps = UnorderedListProps | OrderedListProps;

export type ListProps = {
    noMarginBottom?: boolean;
    children: ReactNode;
} & ListElementProps;

export function List(props: Readonly<ListProps>) {
    if (props.ordered) {
        const { ordered, marker, noMarginBottom, className, ...rest } = props;

        return (
            <ListContext value={{ hasCheck: false }}>
                <ol
                    className={clsx(css.list, css.ordered, noMarginBottom && css['no-margin-bottom'], className)}
                    {...rest}
                />
            </ListContext>
        );
    }

    const { ordered, marker = 'bullet', noMarginBottom, className, ...rest } = props;
    const hasCheck = marker === 'check';

    return (
        <ListContext value={{ hasCheck }}>
            <ul
                // Safari drops the list role from a list with list-style-type: none.
                role={hasCheck ? 'list' : undefined}
                className={clsx(
                    css.list,
                    css.unordered,
                    hasCheck && css.check,
                    noMarginBottom && css['no-margin-bottom'],
                    className,
                )}
                {...rest}
            />
        </ListContext>
    );
}
