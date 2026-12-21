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
            const isOpen = currentKeys.includes(rowKey);

            if (isOpen) return currentKeys.filter(currentKey => currentKey !== rowKey);

            if (multiple) return [...currentKeys, rowKey];

            return [rowKey];
        });
    }

    return <CollapsibleRowsContext value={{ openRowKeys, toggleRow }}>{children}</CollapsibleRowsContext>;
}
