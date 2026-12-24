import type { ReactNode } from 'react';

/**
 * `unstyled` keeps the behaviour, cursor and focus ring of a Button or Link without the rest of its look, for a
 * place that styles it itself.
 */
export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'link' | 'inline-link' | 'destructive' | 'unstyled';

/** A button with text, optionally with an icon before or after it. */
type TextButtonProps = {
    variant?: ButtonVariant;
    icon?: ReactNode;
    iconPosition?: 'start' | 'end';
    iconOnly?: false;
    children: ReactNode;
};

/**
 * A button showing only its icon, so the aria-label is its only name. It's a square, unless it's
 * unstyled. An inline link sits in running text, so it can't be icon-only.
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
