'use client';

import type { RefObject } from 'react';
import { DesktopNavigation } from '@/components/molecules/desktop-navigation/DesktopNavigation';
import { MobileNavigation } from '@/components/molecules/mobile-navigation/MobileNavigation';
import { dictionary } from '@/dictionary/dictionary';
import type { NavigationItem } from '@/types/navigation';
import { PAGE_ROUTES } from '../../consts/page-routes';
import css from './MainNavigation.module.scss';

type MainNavigationProps = {
    /** The element it sits in, e.g. the Header: a click or focus inside it doesn't close the mobile navigation. */
    containerRef?: RefObject<HTMLElement | null>;
};

export function MainNavigation(props: Readonly<MainNavigationProps>) {
    const { containerRef } = props;
    const items: NavigationItem[] = [
        {
            label: dictionary('mainNavigation.links.products'),
            items: [
                { label: dictionary('mainNavigation.links.allProducts'), href: PAGE_ROUTES.allProducts },
                { label: dictionary('mainNavigation.links.productOne'), href: PAGE_ROUTES.productOne },
                { label: dictionary('mainNavigation.links.productTwo'), href: PAGE_ROUTES.productTwo },
                { label: dictionary('mainNavigation.links.productThree'), href: PAGE_ROUTES.productThree },
            ],
        },
        { label: dictionary('mainNavigation.links.about'), href: PAGE_ROUTES.about },
        { label: dictionary('mainNavigation.links.faq'), href: PAGE_ROUTES.faq },
        { label: dictionary('mainNavigation.links.contact'), href: PAGE_ROUTES.contact },
    ];

    return (
        <>
            <DesktopNavigation
                label={dictionary('mainNavigation.navigation')}
                items={items}
                className={css['desktop-navigation']}
            />
            <MobileNavigation
                label={dictionary('mainNavigation.navigation')}
                items={items}
                containerRef={containerRef}
                className={css['mobile-navigation']}
            />
        </>
    );
}
