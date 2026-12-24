'use client';

import { type ChangeEvent, useId, useState, type ComponentProps } from 'react';
import css from './Textarea.module.scss';
import { useFieldRootContext } from '@base-ui/react/internals/field-root-context';
import { Input as BaseInput } from '@base-ui/react/input';
import { mergeProps } from '@base-ui/react/merge-props';
import { FieldDescription } from '../field-description/FieldDescription';
import { clsx } from 'clsx';
import type { WithoutStyle } from '@/types/without-style';

// Like Input, changes come through both the native onChange and Base UI's onValueChange.
export type TextareaProps = WithoutStyle<ComponentProps<'textarea'>> & {
    onValueChange?: BaseInput.Props['onValueChange'];
    hideCharacterCount?: boolean;
    characterCountTrailingText?: string;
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
        characterCountTrailingText,
        hideCharacterCount,
        ...rest
    } = props;
    // Track the character count of an uncontrolled textarea
    const [characterCount, setCharacterCount] = useState(defaultValue?.toString().length ?? 0);
    const characterCountId = useId();
    const { disabled: fieldDisabled } = useFieldRootContext();

    /**
     * Base UI calls both on every change: onChange from the textarea, then onValueChange with its value.
     * Both set the same count, which React batches into one render.
     */
    function onChangeTextarea(event: ChangeEvent<HTMLTextAreaElement>) {
        setCharacterCount(event.target.value.length);
        onChange?.(event);
    }

    function onValueChangeTextarea(value: string, event: BaseInput.ChangeEventDetails) {
        setCharacterCount(value.length);
        onValueChange?.(value, event);
    }

    /**
     * A controlled textarea counts its value (it can change without typing, e.g. when cleared),
     * an uncontrolled one counts what was typed.
     */
    const isControlled = value !== undefined;
    const displayedCharacterCount = isControlled ? value.toString().length : characterCount;
    /**
     * The count goes past maxLength (the textarea doesn't stop typing at it) and turns red there:
     * a hint only, the message comes from the app's validation (ADR 0001).
     * A maxLength of 0 is never useful, so it counts as none: no count, never red.
     */
    const isOverMaxLength = !!maxLength && displayedCharacterCount > maxLength;
    const showCharacterCount = !!maxLength && !hideCharacterCount;
    // A disabled textarea's text can't change, so its count is dimmed and never red.
    const isDisabled = disabled || fieldDisabled;

    function describedByWithCharacterCount(describedBy: string | undefined) {
        if (!showCharacterCount) return describedBy;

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
                className={clsx(css.textarea, className)}
                value={value}
                defaultValue={defaultValue}
            />

            {showCharacterCount && (
                <FieldDescription
                    id={characterCountId}
                    align="end"
                    className={clsx(
                        css['character-count'],
                        isDisabled ? css.disabled : isOverMaxLength && css['over-limit'],
                    )}
                >
                    {displayedCharacterCount}/{maxLength} {characterCountTrailingText}
                </FieldDescription>
            )}
        </>
    );
}
