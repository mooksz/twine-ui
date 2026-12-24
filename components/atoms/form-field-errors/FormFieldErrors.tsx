'use client';

import { Field } from '@base-ui/react/field';
import { useFieldRootContext } from '@base-ui/react/internals/field-root-context';
import { useFormContext } from '@base-ui/react/internals/form-context';
import { clsx } from 'clsx';
import type { ComponentProps } from 'react';
import type { WithoutStyle } from '@/types/without-style';
import css from './FormFieldErrors.module.scss';
import { ErrorMessage } from '../error-message/ErrorMessage';

type FormFieldErrorsProps = Omit<WithoutStyle<ComponentProps<'div'>>, 'children'> & {
    error?: string | string[];
};

/**
 * All of a field's messages: its error (FormField's own and its control's), then Base UI Form's
 * errors for the surrounding Field, by the name its control registers. Base UI only
 * shows Form's errors through a Field.Error without match, which also shows the
 * browser's own message, so they're read here and always shown. Base UI drops one
 * when the visitor edits its field. One Field.Error holds them all: Base UI adds
 * each Field.Error to the control's description when it mounts, so one per
 * message would be read in the order they arrived, not the order shown.
 */
export function FormFieldErrors(props: Readonly<FormFieldErrorsProps>) {
    const { error, className, ...rest } = props;
    const { errors } = useFormContext();
    const { name } = useFieldRootContext();
    const formError = name && Object.hasOwn(errors, name) ? errors[name] : [];

    // Deduped, across both sources too: each message is its own key.
    const messages = [...new Set([error, formError].flat())].filter((message): message is string => !!message);

    if (messages.length === 0) return null;

    return (
        <Field.Error match className={clsx(css['form-field-errors'], className)} {...rest}>
            {messages.map(message => (
                <ErrorMessage key={message}>{message}</ErrorMessage>
            ))}
        </Field.Error>
    );
}
