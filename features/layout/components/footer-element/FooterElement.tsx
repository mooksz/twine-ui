'use client';

import type { ReactNode } from 'react';
import { useContextOrDie } from '@/hooks/use-context-or-die/use-context-or-die';
import { LayoutContext } from '@/providers/layout-provider/layout-context';

type FooterElementProps = {
    children: ReactNode;
    className?: string;
};

export function FooterElement(props: Readonly<FooterElementProps>) {
    const { children, className } = props;
    const { mobileNavigationOpen } = useContextOrDie(LayoutContext);

    return (
        <footer className={className} inert={mobileNavigationOpen}>
            {children}
        </footer>
    );
}
