'use client';

import { clsx } from 'clsx';
import type { ComponentProps } from 'react';
import { useContextOrDie } from '@/hooks/use-context-or-die/use-context-or-die';
import { CollapsibleRowsContext } from '../../collapsible-rows-provider/collapsible-rows-context';
import css from './CollapsibleRow.module.scss';

type CollapsibleRowProps = Omit<ComponentProps<'tr'>, 'hidden'> & {
    rowKey: string;
};

export function CollapsibleRow(props: Readonly<CollapsibleRowProps>) {
    const { rowKey, className, ...rest } = props;
    const { openRowKeys } = useContextOrDie(CollapsibleRowsContext);

    return <tr role="row" hidden={!openRowKeys.includes(rowKey)} className={clsx(css.row, className)} {...rest} />;
}
