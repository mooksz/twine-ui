'use client';

import { use } from 'react';
import { FormFieldErrors } from '../../form-field-errors/FormFieldErrors';
import { ControlErrorContext } from '../form-field-root/control-error-context';

type FormFieldRootErrorsProps = {
    error?: string | string[] | null;
};

/** FormField's errors: its `error` and those its controls found themselves, like a DatePicker's unavailable date. */
export function FormFieldRootErrors(props: Readonly<FormFieldRootErrorsProps>) {
    const { error } = props;
    const { controlErrors } = use(ControlErrorContext);

    return <FormFieldErrors error={[error ?? [], controlErrors ?? []].flat()} />;
}
