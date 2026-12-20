'use client';

import { type ReactNode, useState } from 'react';
import { OpenRowsContext } from './open-rows-context';

type OpenRowsProviderProps = {
    multiple?: boolean;
    children: ReactNode;
};

export function OpenRowsProvider(props: Readonly<OpenRowsProviderProps>) {
    const { multiple, children } = props;
    const [openRowKeys, setOpenRowKeys] = useState<string[]>([]);

    function toggleRow(rowKey: string) {
        setOpenRowKeys(currentKeys => {
            const otherKeys = currentKeys.filter(currentKey => currentKey !== rowKey);

            if (currentKeys.includes(rowKey)) return otherKeys;

            return multiple ? [...otherKeys, rowKey] : [rowKey];
        });
    }

    return <OpenRowsContext value={{ openRowKeys, toggleRow }}>{children}</OpenRowsContext>;
}
