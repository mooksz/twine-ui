'use client';

import type { BaseButtonProps } from '@/types/button';
import css from './Link.module.scss';
import type { ComponentProps, ComponentType } from 'react';
import NextLink from 'next/link';
import { isInternalNonNextLink } from './utils/is-internal-non-next-link';
import { isExternalLink } from './utils/is-external-link';
import { getTarget } from './utils/get-target';
import { getRel } from './utils/get-rel';
import { omitNextLinkProps } from './utils/omit-next-link-props';
import { Route } from 'next';
import { clsx } from 'clsx';
import { ExternalLink } from 'lucide-react';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';

type LinkProps<T extends string> = Omit<ComponentProps<typeof NextLink>, 'href'> &
    BaseButtonProps & {
        href: Route<T>;
        nonNextLink?: boolean;
        disabled?: boolean;
    };

export function Link<T extends string>(props: Readonly<LinkProps<T>>) {
    const { t } = useDictionary();
    const {
        variant = 'primary',
        className,
        href,
        target,
        children,
        rel,
        nonNextLink,
        disabled,
        onClick,
        icon,
        iconPosition = 'start',
        iconOnly,
        'aria-label': ariaLabel,
        ...rest
    } = props;

    const isExternal = isExternalLink(href);

    const isPlainLink = disabled || isInternalNonNextLink(href) || isExternal || nonNextLink;

    /**
     * Either way Comp renders an <a>, so it's typed as one: that unifies the
     * interface and lets a disabled link go without href.
     */
    const Comp = (isPlainLink ? 'a' : NextLink) as ComponentType<ComponentProps<'a'>>;

    const elementProps = isPlainLink ? omitNextLinkProps(rest) : rest;

    const showExternalIcon = isExternal && !icon;

    const computedTarget = getTarget(target, isExternal);

    const opensInNewTab = computedTarget === '_blank';

    const externalText = t('link.externalLink');

    const newTabText = t('link.opensInNewTab');

    /**
     * An aria-label replaces the link's content as its accessible name, so an
     * icon-only link (which always has one) carries the warnings in its label
     * instead of the hidden texts below.
     */
    const computedAriaLabel = iconOnly
        ? [ariaLabel, isExternal && externalText, opensInNewTab && newTabText].filter(Boolean).join(' ')
        : ariaLabel;

    /**
     * A disabled link loses its href, so it can't be followed or tabbed to;
     * role="link" keeps it announced as a link (an <a> without href has no
     * role), and aria-disabled says why it does nothing.
     */
    const linkProps = disabled
        ? { role: 'link', 'aria-disabled': true, 'data-disabled': '' }
        : { href, target: computedTarget, rel: getRel(rel, isExternal), onClick };

    return (
        <Comp
            className={clsx(
                variant !== 'unstyled' && [css.button, iconOnly && css['icon-only']],
                css[variant],
                className,
            )}
            aria-label={computedAriaLabel}
            {...linkProps}
            {...elementProps}
        >
            {iconPosition === 'start' && showExternalIcon && (
                <span className={css.icon} aria-hidden="true">
                    <ExternalLink />
                </span>
            )}

            {iconPosition === 'start' && icon && (
                <span className={css.icon} aria-hidden="true">
                    {icon}
                </span>
            )}

            {children}

            {iconPosition === 'end' && showExternalIcon && (
                <span className={css.icon} aria-hidden="true">
                    <ExternalLink />
                </span>
            )}

            {iconPosition === 'end' && icon && (
                <span className={css.icon} aria-hidden="true">
                    {icon}
                </span>
            )}

            {/* The leading space keeps screen readers from running these into
                the link text ("Read moreExternal link."). */}
            {!iconOnly && isExternal && <span className="sr-only"> {externalText}</span>}

            {!iconOnly && opensInNewTab && <span className="sr-only"> {newTabText}</span>}
        </Comp>
    );
}
