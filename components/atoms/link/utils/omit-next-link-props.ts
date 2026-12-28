import type NextLink from 'next/link';
import type { ComponentProps } from 'react';

type NextLinkOnlyProp = Exclude<keyof ComponentProps<typeof NextLink>, keyof ComponentProps<'a'>>;

// A Record, so TypeScript reports a prop that a Next.js update adds or removes.
const NEXT_LINK_ONLY_PROPS: Record<NextLinkOnlyProp, true> = {
    as: true,
    replace: true,
    scroll: true,
    shallow: true,
    passHref: true,
    prefetch: true,
    locale: true,
    legacyBehavior: true,
    onNavigate: true,
    transitionTypes: true,
};

/** Leaves out the props only `next/link` knows, like `prefetch`: a plain `<a>` would get them as attributes. */
export function omitNextLinkProps<Props extends object>(props: Props) {
    const anchorProps = Object.entries(props).filter(([name]) => !Object.hasOwn(NEXT_LINK_ONLY_PROPS, name));

    return Object.fromEntries(anchorProps) as Omit<Props, NextLinkOnlyProp>;
}
