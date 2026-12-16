'use client';

import { clsx } from 'clsx';
import { useRef } from 'react';
import { useContextOrDie } from '@/hooks/use-context-or-die/use-context-or-die';
import { LayoutContext } from '@/providers/layout-provider/layout-context';
import css from './Header.module.scss';
import { useHideOnScroll } from '@/hooks/use-hide-on-scroll/use-hide-on-scroll';

export function Header() {
    const headerRef = useRef<HTMLElement>(null);
    const { mobileNavigationOpen } = useContextOrDie(LayoutContext);
    const { hidden } = useHideOnScroll({ elementRef: headerRef, paused: mobileNavigationOpen, showOffset: 32 });

    return (
        <header ref={headerRef} className={clsx(css.header, hidden && css.hidden)}>
            Header
        </header>
    );
}
