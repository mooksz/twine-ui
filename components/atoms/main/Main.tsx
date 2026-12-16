'use client';

import type { ReactNode } from 'react';
import { useContextOrDie } from '@/hooks/use-context-or-die/use-context-or-die';
import { LayoutContext } from '@/providers/layout-provider/layout-context';

type MainProps = {
    children: ReactNode;
};

export function Main(props: Readonly<MainProps>) {
    const { children } = props;
    const { mobileNavigationOpen } = useContextOrDie(LayoutContext);

    return (
        <main id="main" inert={mobileNavigationOpen}>
            {children}
        </main>
    );
}
