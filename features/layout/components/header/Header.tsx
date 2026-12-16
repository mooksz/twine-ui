'use client';

import { clsx } from 'clsx';
import { MessageCircle } from 'lucide-react';
import { useRef } from 'react';
import { Container } from '@/components/atoms/grid/container/Container';
import { Link } from '@/components/atoms/link/Link';
import { LogoLink } from '@/components/atoms/logo-link/LogoLink';
import { dictionary } from '@/dictionary/dictionary';
import { useContextOrDie } from '@/hooks/use-context-or-die/use-context-or-die';
import { LayoutContext } from '@/providers/layout-provider/layout-context';
import { PAGE_ROUTES } from '../../consts/page-routes';
import { MainNavigation } from '../main-navigation/MainNavigation';
import css from './Header.module.scss';
import { useHideOnScroll } from '@/hooks/use-hide-on-scroll/use-hide-on-scroll';

export function Header() {
    const headerRef = useRef<HTMLElement>(null);
    const { mobileNavigationOpen } = useContextOrDie(LayoutContext);
    const { hidden } = useHideOnScroll({ elementRef: headerRef, paused: mobileNavigationOpen, showOffset: 32 });

    return (
        <header ref={headerRef} className={clsx(css.header, hidden && css.hidden)}>
            <Container className={css.content}>
                <LogoLink className={css['logo-link']} />
                <Link
                    href={PAGE_ROUTES.contact}
                    variant="primary"
                    iconOnly
                    icon={<MessageCircle />}
                    aria-label={dictionary('header.contact')}
                    className={css['contact-icon-link']}
                />
                <MainNavigation containerRef={headerRef} />
                <Link
                    href={PAGE_ROUTES.contact}
                    variant="primary"
                    icon={<MessageCircle />}
                    className={css['contact-link']}
                >
                    {dictionary('header.contact')}
                </Link>
            </Container>
        </header>
    );
}
