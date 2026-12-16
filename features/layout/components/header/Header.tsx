'use client';

import { clsx } from 'clsx';
import { useRef } from 'react';
import { useContextOrDie } from '@/hooks/use-context-or-die/use-context-or-die';
import { useHideOnScroll } from '@/hooks/use-hide-on-scroll/use-hide-on-scroll';
import { LayoutContext } from '@/providers/layout-provider/layout-context';
import css from './Header.module.scss';

type HeaderProps = {
    /** Slides the header out of view on a scroll down and back in on a scroll up. Defaults to true. */
    hideOnScroll?: boolean;
};

export function Header(props: Readonly<HeaderProps>) {
    const { hideOnScroll = true } = props;
    const headerRef = useRef<HTMLElement>(null);
    const { mobileNavigationOpen } = useContextOrDie(LayoutContext);
    const { hidden } = useHideOnScroll({
        elementRef: headerRef,
        paused: !hideOnScroll || mobileNavigationOpen,
        showOffset: 32,
    });

    return (
        <header ref={headerRef} className={clsx(css.header, hidden && css.hidden)}>
            Header
        </header>
    );
}
