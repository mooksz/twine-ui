'use client';

import type { ComponentProps, ReactNode } from 'react';
import { useContextOrDie } from '@/hooks/use-context-or-die/use-context-or-die';
import { LayoutContext } from '@/providers/layout-provider/layout-context';
import type { OmitStrict } from '@/types/omit-strict';

type MainProps = OmitStrict<ComponentProps<'main'>, 'id' | 'inert'> & {
    children: ReactNode;
};

export function Main(props: Readonly<MainProps>) {
    const { children, ...rest } = props;
    const { mobileNavigationOpen } = useContextOrDie(LayoutContext);

    return (
        <main id="main" inert={mobileNavigationOpen} {...rest}>
            {children}
        </main>
    );
}
