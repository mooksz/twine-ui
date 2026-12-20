'use client';

import type { ComponentProps } from 'react';
import { useContextOrDie } from '@/hooks/use-context-or-die/use-context-or-die';
import { OpenRowsContext } from '../../../open-rows-provider/open-rows-context';

type OpenableRowProps = Omit<ComponentProps<'tr'>, 'hidden'> & {
    rowKey: string;
};

export function OpenableRow(props: Readonly<OpenableRowProps>) {
    const { rowKey, ...rest } = props;
    const { openRowKeys } = useContextOrDie(OpenRowsContext);

    return <tr role="row" hidden={!openRowKeys.includes(rowKey)} {...rest} />;
}
