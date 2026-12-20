'use client';

import { type ReactNode, useState } from 'react';
import { CollapsibleRowsContext } from './collapsible-rows-context';

type CollapsibleRowsProviderProps = {
    multiple?: boolean;
    children: ReactNode;
};

export function CollapsibleRowsProvider(props: Readonly<CollapsibleRowsProviderProps>) {
    const { multiple, children } = props;
    const [openRowKeys, setOpenRowKeys] = useState<string[]>([]);

    function toggleRow(rowKey: string) {
        setOpenRowKeys(currentKeys => {
            const otherKeys = currentKeys.filter(currentKey => currentKey !== rowKey);

            if (currentKeys.includes(rowKey)) return otherKeys;

            return multiple ? [...otherKeys, rowKey] : [rowKey];
        });
    }

    return <CollapsibleRowsContext value={{ openRowKeys, toggleRow }}>{children}</CollapsibleRowsContext>;
}
