'use client';

import { use } from 'react';
import { FormFieldErrors } from '../../form-field-errors/FormFieldErrors';
import { ControlErrorContext } from '../form-field-root/control-error-context';

type FormFieldRootErrorsProps = {
    error?: string | string[];
};

/** FormField's errors: its `error` and the one its control found itself, like a DatePicker's unavailable date. */
export function FormFieldRootErrors(props: Readonly<FormFieldRootErrorsProps>) {
    const { error } = props;
    const { controlError } = use(ControlErrorContext);

    return <FormFieldErrors error={[error ?? [], controlError ?? []].flat()} />;
}
