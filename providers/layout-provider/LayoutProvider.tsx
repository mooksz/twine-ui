'use client';

import { type ReactNode, useState } from 'react';
import { LayoutContext } from './layout-context';

type LayoutProviderProps = {
    children: ReactNode;
};

export function LayoutProvider(props: Readonly<LayoutProviderProps>) {
    const { children } = props;
    const [mobileNavigationOpen, setMobileNavigationOpen] = useState(false);

    return <LayoutContext value={{ mobileNavigationOpen, setMobileNavigationOpen }}>{children}</LayoutContext>;
}
