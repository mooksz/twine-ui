'use client';

import type { RefObject } from 'react';
import { DesktopNavigation } from '@/components/molecules/desktop-navigation/DesktopNavigation';
import { MobileNavigation } from '@/components/molecules/mobile-navigation/MobileNavigation';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import type { NavigationItem } from '@/types/navigation';
import css from './MainNavigation.module.scss';

type MainNavigationProps = {
    /** The element it sits in, e.g. the Header: a click or focus inside it doesn't close the mobile navigation. */
    containerRef?: RefObject<HTMLElement | null>;
};

const items: NavigationItem[] = [];

export function MainNavigation(props: Readonly<MainNavigationProps>) {
    const { t } = useDictionary();
    const { containerRef } = props;

    return (
        <>
            <DesktopNavigation
                label={t('mainNavigation.navigation')}
                items={items}
                className={css['desktop-navigation']}
            />
            <MobileNavigation
                label={t('mainNavigation.navigation')}
                items={items}
                containerRef={containerRef}
                className={css['mobile-navigation']}
            />
        </>
    );
}
