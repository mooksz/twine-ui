'use client';

import { clsx } from 'clsx';
import type { ComponentProps } from 'react';
import { useContextOrDie } from '@/hooks/use-context-or-die/use-context-or-die';
import type { WithoutStyle } from '@/types/without-style';
import { CollapsibleRowsContext } from '../../collapsible-rows-provider/collapsible-rows-context';
import css from './CollapsibleRow.module.scss';

type CollapsibleRowProps = Omit<WithoutStyle<ComponentProps<'tr'>>, 'aria-hidden' | 'hidden'> & {
    rowKey: string;
    /** Keeps the closed row rendered, without height: its content hides itself. */
    hiddenUntilFound?: boolean;
};

export function CollapsibleRow(props: Readonly<CollapsibleRowProps>) {
    const { rowKey, hiddenUntilFound, className, ...rest } = props;
    const { openRowKeys } = useContextOrDie(CollapsibleRowsContext);

    const isClosed = !openRowKeys.includes(rowKey);

    return (
        <tr
            role="row"
            hidden={isClosed && !hiddenUntilFound}
            // Keeps a screen reader from reading the closed row as an empty one.
            aria-hidden={(isClosed && hiddenUntilFound) || undefined}
            className={clsx(css.row, className)}
            {...rest}
        />
    );
}
