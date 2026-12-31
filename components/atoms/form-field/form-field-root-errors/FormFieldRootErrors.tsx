'use client';

import { use } from 'react';
import { FormFieldErrors } from '../../form-field-errors/FormFieldErrors';
import { ControlErrorContext } from '../form-field-root/control-error-context';
import { toErrorList } from '@/utils/to-error-list';
import type { FieldError } from '@/types/field-error';

type FormFieldRootErrorsProps = {
    error?: FieldError;
};

/** FormField's errors: its `error` and those its controls found themselves, like a DatePicker's unavailable date. */
export function FormFieldRootErrors(props: Readonly<FormFieldRootErrorsProps>) {
    const { error } = props;
    const { controlErrors } = use(ControlErrorContext);

    return <FormFieldErrors error={[...toErrorList(error), ...(controlErrors ?? [])]} />;
}
