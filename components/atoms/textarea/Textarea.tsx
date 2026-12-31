'use client';

import { type ChangeEvent, useId, useState, type ComponentProps } from 'react';
import css from './Textarea.module.scss';
import { Input as BaseInput } from '@base-ui/react/input';
import { mergeProps } from '@base-ui/react/merge-props';
import { FieldDescription } from '../field-description/FieldDescription';
import { clsx } from 'clsx';

type TextareaCharacterCountState = { count: number; limit?: number };

// Like Input, changes come through both the native onChange and Base UI's onValueChange.
export type TextareaProps = ComponentProps<'textarea'> & {
    onValueChange?: BaseInput.Props['onValueChange'];
    // Only for the count: the visitor can type past it, and the app checks it. The native maxLength stops the typing.
    characterLimit?: number;
    /**
     * `true` by default: shows "72/500" when there's a `characterLimit` or `maxLength`. A callback returns its own
     * text, also without a limit. An empty text shows nothing.
     */
    characterCount?: boolean | ((state: TextareaCharacterCountState) => string);
};

export function Textarea(props: Readonly<TextareaProps>) {
    const {
        className,
        disabled,
        maxLength,
        value,
        defaultValue,
        onChange,
        onValueChange,
        characterLimit,
        characterCount = true,
        ...rest
    } = props;
    // Track the character count of an uncontrolled textarea
    const [uncontrolledCharacterCount, setUncontrolledCharacterCount] = useState(defaultValue?.toString().length ?? 0);
    const characterCountId = useId();

    /**
     * Base UI calls both on every change: onChange from the textarea, then onValueChange with its value.
     * Both set the same count, which React batches into one render.
     */
    function onChangeTextarea(event: ChangeEvent<HTMLTextAreaElement>) {
        setUncontrolledCharacterCount(event.target.value.length);
        onChange?.(event);
    }

    function onValueChangeTextarea(value: string, event: BaseInput.ChangeEventDetails) {
        setUncontrolledCharacterCount(value.length);
        onValueChange?.(value, event);
    }

    /**
     * A controlled textarea counts its value (it can change without typing, e.g. when cleared),
     * an uncontrolled one counts what was typed.
     */
    const isControlled = value !== undefined;
    const displayedCharacterCount = isControlled ? value.toString().length : uncontrolledCharacterCount;
    /**
     * The count goes past characterLimit and turns red there: a hint only, the message comes from the app's validation
     * (ADR 0001). A limit of 0 is never useful, so it counts as none.
     */
    const limit = characterLimit || maxLength || undefined;
    const isOverLimit = !!limit && displayedCharacterCount > limit;

    function getCharacterCountText() {
        if (typeof characterCount === 'function') return characterCount({ count: displayedCharacterCount, limit });

        return characterCount && limit ? `${displayedCharacterCount}/${limit}` : '';
    }

    const characterCountText = getCharacterCountText();

    function describedByWithCharacterCount(describedBy: string | undefined) {
        if (!characterCountText) return describedBy;

        return describedBy ? `${describedBy} ${characterCountId}` : characterCountId;
    }

    /**
     * Base UI's Input rendered as a textarea, so it registers with Field like Input does.
     * Its props are typed for an <input>, but the events come from the textarea it renders.
     */
    const baseInputProps = rest as BaseInput.Props;

    return (
        <>
            <BaseInput
                {...baseInputProps}
                render={fieldProps => (
                    <textarea
                        {...mergeProps<'textarea'>(fieldProps, {
                            onChange: onChangeTextarea,
                            'aria-describedby': describedByWithCharacterCount(fieldProps['aria-describedby']),
                        })}
                    />
                )}
                onValueChange={onValueChangeTextarea}
                disabled={disabled}
                maxLength={maxLength}
                className={clsx(css.textarea, className)}
                value={value}
                defaultValue={defaultValue}
            />

            {characterCountText && (
                <FieldDescription
                    id={characterCountId}
                    align="end"
                    className={clsx(css['character-count'], isOverLimit && css['over-limit'])}
                >
                    {characterCountText}
                </FieldDescription>
            )}
        </>
    );
}
