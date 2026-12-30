'use client';

import { Field } from '@base-ui/react/field';
import { clsx } from 'clsx';
import type { ComponentProps } from 'react';
import css from './FormFieldErrors.module.scss';
import { ErrorMessage } from '../error-message/ErrorMessage';
import type { OmitStrict } from '@/types/omit-strict';

type FormFieldErrorsProps = OmitStrict<ComponentProps<'div'>, 'children'> & {
    error?: string | string[];
};

/**
 * All of a field's messages: its error (FormField's own and its control's), then what Base UI's
 * Field.Error shows itself, as its children: Form's errors for the field, or else the browser's
 * message for a failed native check. One message is a text, several are a `<ul>`.
 * One Field.Error holds them all: Base UI adds each Field.Error to the control's description
 * when it mounts, so one per message would be read in the order they arrived, not the order shown.
 */
export function FormFieldErrors(props: Readonly<FormFieldErrorsProps>) {
    const { error, className, ...rest } = props;
    const ownMessages = [error].flat().filter((message): message is string => !!message);

    return (
        <Field.Error
            // Without match, Field.Error only shows when it has a message itself.
            match={ownMessages.length > 0 || undefined}
            className={clsx(css['form-field-errors'], className)}
            render={({ children, ...errorProps }) => (
                <div {...errorProps}>
                    {ownMessages.map((message, index) => (
                        <ErrorMessage key={index}>{message}</ErrorMessage>
                    ))}
                    {children && typeof children === 'string' ? <ErrorMessage>{children}</ErrorMessage> : children}
                </div>
            )}
            {...rest}
        />
    );
}
