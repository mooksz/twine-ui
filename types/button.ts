import type { ReactNode } from 'react';

/** `unstyled` keeps the behaviour of a Button or Link without its look, for a place that styles it itself. */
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
 * A square button showing only its icon, so the aria-label is its only name. An inline link sits
 * in running text, so it can't be icon-only. Neither can an unstyled button: the square is a look.
 */
type IconOnlyButtonProps = {
    variant?: Exclude<ButtonVariant, 'inline-link' | 'unstyled'>;
    icon: ReactNode;
    iconPosition?: never;
    iconOnly: true;
    'aria-label': string;
    children?: never;
};

export type BaseButtonProps = TextButtonProps | IconOnlyButtonProps;
