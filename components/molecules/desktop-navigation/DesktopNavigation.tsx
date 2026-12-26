'use client';

import { NavigationMenu } from '@base-ui/react/navigation-menu';
import { clsx } from 'clsx';
import { usePathname } from 'next/navigation';
import { Chevron } from '@/components/atoms/chevron/Chevron';
import { Link } from '@/components/atoms/link/Link';
import type { NavigationItem } from '@/types/navigation';
import { isCurrentPage } from '@/utils/is-current-page';
import css from './DesktopNavigation.module.scss';
import type { OmitStrict } from '@/types/omit-strict';

type DesktopNavigationBaseUIProps = OmitStrict<
    Omit<NavigationMenu.Root.Props<string>, 'className'>,
    'children' | 'orientation'
>;

type DesktopNavigationProps = {
    label: string;
    items: NavigationItem[];
    className?: string;
} & DesktopNavigationBaseUIProps;

export function DesktopNavigation(props: Readonly<DesktopNavigationProps>) {
    const { label, items, className, ...rest } = props;
    const pathname = usePathname();

    return (
        <NavigationMenu.Root aria-label={label} className={clsx(css.navigation, className)} {...rest}>
            <NavigationMenu.List className={css.list}>
                {items.map(item => {
                    if ('items' in item) {
                        return (
                            <NavigationMenu.Item key={item.label} value={item.label}>
                                <NavigationMenu.Trigger
                                    className={clsx(css.trigger, isCurrentPage({ item, pathname }) && css.current)}
                                >
                                    {item.label}
                                    <NavigationMenu.Icon
                                        className={css['chevron-icon']}
                                        render={(iconProps, state) => (
                                            <span {...iconProps}>
                                                <Chevron
                                                    orientation={state.open ? 'up' : 'down'}
                                                    className={css.chevron}
                                                />
                                            </span>
                                        )}
                                    />
                                </NavigationMenu.Trigger>
                                <NavigationMenu.Content>
                                    <ul>
                                        {item.items.map(panelLink => (
                                            <li key={panelLink.href}>
                                                <NavigationMenu.Link
                                                    active={isCurrentPage({ item: panelLink, pathname })}
                                                    render={
                                                        <Link
                                                            href={panelLink.href}
                                                            variant="link"
                                                            className={css['panel-link']}
                                                        >
                                                            {panelLink.label}
                                                        </Link>
                                                    }
                                                />
                                            </li>
                                        ))}
                                    </ul>
                                </NavigationMenu.Content>
                            </NavigationMenu.Item>
                        );
                    }

                    return (
                        <NavigationMenu.Item key={item.href}>
                            <NavigationMenu.Link
                                active={isCurrentPage({ item, pathname })}
                                render={
                                    <Link href={item.href} variant="link" className={css.link}>
                                        {item.label}
                                    </Link>
                                }
                            />
                        </NavigationMenu.Item>
                    );
                })}
            </NavigationMenu.List>

            <NavigationMenu.Portal>
                <NavigationMenu.Positioner className={css.positioner} side="bottom" align="start" sideOffset={16}>
                    <NavigationMenu.Popup className={css.popup}>
                        <NavigationMenu.Viewport />
                    </NavigationMenu.Popup>
                </NavigationMenu.Positioner>
            </NavigationMenu.Portal>
        </NavigationMenu.Root>
    );
}
