'use client';

import { Collapsible } from '@base-ui/react/collapsible';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { type ComponentProps, type RefObject, useEffect } from 'react';
import { Button } from '@/components/atoms/button/Button';
import { Link } from '@/components/atoms/link/Link';
import { Separator } from '@/components/atoms/separator/Separator';
import { t } from '@/dictionary/dictionary';
import { useContextOrDie } from '@/hooks/use-context-or-die/use-context-or-die';
import { LayoutContext } from '@/providers/layout-provider/layout-context';
import type { NavigationItem } from '@/types/navigation';
import { isCurrentPage } from '@/utils/is-current-page';
import css from './MobileNavigation.module.scss';
import { useMobileNavigation } from './use-mobile-navigation/use-mobile-navigation';
import type { OmitStrict } from '@/types/omit-strict';

type MobileNavigationProps = OmitStrict<ComponentProps<'div'>, 'children'> & {
    /** Names the `<nav>`. The button that opens it has `triggerLabel`. */
    label: string;
    /** The name of the button that opens the navigation: "Menu" by default. */
    triggerLabel?: string;
    items: NavigationItem[];
    /** The element it sits in, e.g. the Header: a click or focus inside it doesn't close the navigation. */
    containerRef?: RefObject<HTMLElement | null>;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
};

export function MobileNavigation(props: Readonly<MobileNavigationProps>) {
    const {
        label,
        triggerLabel = t('mobileNavigation.menu'),
        items,
        containerRef,
        open: controlledOpen,
        defaultOpen,
        onOpenChange,
        ...rest
    } = props;
    const pathname = usePathname();
    const { setMobileNavigationOpen } = useContextOrDie(LayoutContext);
    const { open, setOpen, triggerRef, navigationRef } = useMobileNavigation({
        containerRef,
        open: controlledOpen,
        defaultOpen,
        onOpenChange,
    });

    // From open itself, not from onOpenChange: a parent that controls open can change it, or not follow a click.
    useEffect(() => {
        if (!open) return;

        setMobileNavigationOpen(true);

        return () => setMobileNavigationOpen(false);
    }, [open, setMobileNavigationOpen]);

    const links = items.flatMap(item => ('items' in item ? item.items : [item]));

    return (
        <Collapsible.Root open={open} onOpenChange={setOpen} {...rest}>
            <Collapsible.Trigger
                ref={triggerRef}
                className={css.trigger}
                render={
                    <Button
                        variant="secondary"
                        iconOnly
                        icon={
                            <span className={css.icons}>
                                <Menu className={css['menu-icon']} />
                                <X className={css['close-icon']} />
                            </span>
                        }
                        aria-label={triggerLabel}
                    />
                }
            />
            <Collapsible.Panel className={css.panel}>
                <nav ref={navigationRef} aria-label={label} className={css.navigation}>
                    <ul>
                        {links.map((link, index) => (
                            <li key={link.href}>
                                {index > 0 && <Separator />}
                                <Link
                                    href={link.href}
                                    variant="link"
                                    aria-current={isCurrentPage({ item: link, pathname }) ? 'page' : undefined}
                                    className={css.link}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </Collapsible.Panel>
        </Collapsible.Root>
    );
}
