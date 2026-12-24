'use client';

import { Field } from '@base-ui/react/field';
import { useState } from 'react';
import type { WithoutStyle } from '@/types/without-style';
import { type ControlError, ControlErrorContext } from './control-error-context';

type FormFieldRootProps = WithoutStyle<Field.Root.Props>;

/** Keeps the errors its controls find themselves, so FormField can stay a Server Component. */
export function FormFieldRoot(props: Readonly<FormFieldRootProps>) {
    const { invalid, ...rest } = props;
    const [errorsByControlId, setErrorsByControlId] = useState<Record<string, string | undefined>>({});
    const controlErrors = Object.values(errorsByControlId).filter(error => error !== undefined);

    function setControlError(controlError: ControlError) {
        const { id, error } = controlError;

        setErrorsByControlId(previousErrors => ({ ...previousErrors, [id]: error }));
    }

    return (
        <ControlErrorContext value={{ controlErrors, setControlError }}>
            <Field.Root invalid={invalid || controlErrors.length > 0} {...rest} />
        </ControlErrorContext>
    );
}
