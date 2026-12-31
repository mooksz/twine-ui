'use client';

import { Field } from '@base-ui/react/field';
import { clsx } from 'clsx';
import { Children, type ComponentProps, isValidElement, type PropsWithChildren, type ReactNode } from 'react';
import css from './FormFieldErrors.module.scss';
import { ErrorMessage } from '../error-message/ErrorMessage';
import type { OmitStrict } from '@/types/omit-strict';

type FormFieldErrorsProps = OmitStrict<ComponentProps<'div'>, 'children'> & {
    error?: string | string[] | null;
};

/** The texts in what Field.Error renders itself: one text, or a `<ul>` with an `<li>` per message. */
function getMessages(children: ReactNode): string[] {
    return Children.toArray(children).flatMap(child =>
        isValidElement<PropsWithChildren>(child) ? getMessages(child.props.children) : String(child),
    );
}

/**
 * All of a field's messages: its error (FormField's own and its control's), then what Base UI's
 * Field.Error shows itself, as its children: Form's errors for the field, or else the browser's
 * message for a failed native check. The same text shows once.
 * One Field.Error holds them all: Base UI adds each Field.Error to the control's description
 * when it mounts, so one per message would be read in the order they arrived, not the order shown.
 */
export function FormFieldErrors(props: Readonly<FormFieldErrorsProps>) {
    const { error, className, ...rest } = props;
    const ownMessages = [error ?? []].flat().filter(message => !!message);

    return (
        <Field.Error
            // Without match, Field.Error only shows when it has a message itself.
            match={ownMessages.length > 0 || undefined}
            render={({ children, ...errorProps }) => {
                const messages = [...new Set([...ownMessages, ...getMessages(children)])].filter(message => !!message);

                return (
                    // Without a message, its margin would leave a gap.
                    <div
                        hidden={messages.length === 0}
                        className={clsx(css['form-field-errors'], className)}
                        {...errorProps}
                    >
                        {messages.map(message => (
                            <ErrorMessage key={message}>{message}</ErrorMessage>
                        ))}
                    </div>
                );
            }}
            {...rest}
        />
    );
}
