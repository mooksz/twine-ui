import type { ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'link' | 'inline-link' | 'destructive';

/** A button with text, optionally with an icon before or after it. */
type TextButtonProps = {
    variant?: ButtonVariant;
    icon?: ReactNode;
    iconPosition?: 'start' | 'end';
    iconOnly?: false;
    children: ReactNode;
};

/**
 * A square button showing only its icon, so the aria-label is its only name. An inline link sits
 * in running text, so it can't be icon-only.
 */
type IconOnlyButtonProps = {
    variant?: Exclude<ButtonVariant, 'inline-link'>;
    icon: ReactNode;
    iconPosition?: never;
    iconOnly: true;
    'aria-label': string;
    children?: never;
};

export type BaseButtonProps = TextButtonProps | IconOnlyButtonProps;
