'use client';

import { Field } from '@base-ui/react/field';
import { useFieldRootContext } from '@base-ui/react/internals/field-root-context';
import { useFormContext } from '@base-ui/react/internals/form-context';
import { clsx } from 'clsx';
import { use } from 'react';
import css from './FormFieldErrors.module.scss';
import { ErrorMessage } from '../error-message/ErrorMessage';
import { ControlErrorContext } from '../form-field/form-field-root/control-error-context';

type FormFieldErrorsProps = {
    error?: string | string[];
    /** Also shows the error FormField's control found itself. Only for FormField's own errors, not a field inside it. */
    showControlError?: boolean;
    className?: string;
};

/**
 * All of a field's messages: its error, then its control's own error (with
 * showControlError), then Base UI Form's errors for the surrounding Field, by the name
 * its control registers. Base UI only shows Form's errors through a Field.Error
 * without match, which also shows the browser's own message, so they're read here and
 * always shown. Base UI drops one when the visitor edits its field. One Field.Error
 * holds them all: Base UI adds each Field.Error to the control's description when it
 * mounts, so one per message would be read in the order they arrived, not the order
 * shown.
 */
export function FormFieldErrors(props: Readonly<FormFieldErrorsProps>) {
    const { error, showControlError, className } = props;
    const { errors } = useFormContext();
    const { name } = useFieldRootContext();
    const { controlError } = use(ControlErrorContext);
    const formError = name && Object.hasOwn(errors, name) ? errors[name] : [];

    // Deduped, across the sources too: each message is its own key.
    const messages = [...new Set([error, showControlError && controlError, formError].flat())].filter(
        (message): message is string => !!message,
    );

    if (messages.length === 0) return null;

    return (
        <Field.Error match className={clsx(css['form-field-errors'], className)}>
            {messages.map(message => (
                <ErrorMessage key={message}>{message}</ErrorMessage>
            ))}
        </Field.Error>
    );
}
