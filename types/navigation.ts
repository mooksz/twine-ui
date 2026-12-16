import type { Route } from 'next';

type NavigationLink = {
    label: string;
    href: Route;
};

export type NavigationGroup = {
    label: string;
    items: NavigationLink[];
};

export type NavigationItem = NavigationLink | NavigationGroup;
