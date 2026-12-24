'use client';

import { Button as BaseUIButton } from '@base-ui/react/button';
import type { BaseButtonProps } from '@/types/button';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import type { WithoutStyle } from '@/types/without-style';
import css from './Button.module.scss';
import { clsx } from 'clsx';
import { Spinner } from '../spinner/Spinner';

/**
 * Only the consumer knows whether `render` ends up as a `<button>` (it can be a function or a
 * component wrapping one), so a render prop must say so through `nativeButton`. Base UI's dev
 * check reports a wrong answer once the element is mounted.
 *
 * Never render a link through `render`: links are `Link`'s job, and it shares Button's look.
 */
type RenderProps =
    | { render?: undefined; nativeButton?: never }
    | { render: NonNullable<BaseUIButton.Props['render']>; nativeButton: boolean };

type ButtonBaseUIProps = Omit<WithoutStyle<BaseUIButton.Props>, 'render' | 'nativeButton'>;

type ButtonProps = ButtonBaseUIProps & RenderProps & BaseButtonProps & { loading?: boolean };

export function Button(props: Readonly<ButtonProps>) {
    const {
        variant = 'primary',
        className,
        type = 'button',
        focusableWhenDisabled,
        loading,
        disabled,
        children,
        icon,
        iconPosition = 'start',
        iconOnly,
        ...rest
    } = props;

    /** If state is loading, the button should be focusable, but only if focusableWhenDisabled prop is not controlled/specified */
    const isFocusableWhenDisabled = focusableWhenDisabled ?? loading;

    /** If state is loading, the button should be disabled, but only if disable prop is not controlled/specified */
    const isDisabled = disabled ?? loading;

    /** While loading, a spinner takes the icon's place */
    const shownIcon = loading ? <Spinner /> : icon;

    return (
        <BaseUIButton
            focusableWhenDisabled={isFocusableWhenDisabled}
            disabled={isDisabled}
            aria-busy={loading || undefined}
            /*
             * Base UI resolves a className function with its own state (so a loading button
             * counts as disabled); ours wraps it to add the variant classes.
             */
            className={state =>
                clsx(
                    variant !== 'unstyled' && [css.button, iconOnly && css['icon-only']],
                    css[variant],
                    resolveStateClassName({ className, state }),
                )
            }
            type={type}
            {...rest}
        >
            {iconPosition === 'start' && shownIcon && (
                <span className={css.icon} aria-hidden="true">
                    {shownIcon}
                </span>
            )}
            {children}
            {iconPosition === 'end' && shownIcon && (
                <span className={css.icon} aria-hidden="true">
                    {shownIcon}
                </span>
            )}
        </BaseUIButton>
    );
}
