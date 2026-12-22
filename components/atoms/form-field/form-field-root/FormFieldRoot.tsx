'use client';

import { Field } from '@base-ui/react/field';
import { useState } from 'react';
import { ControlErrorContext } from './control-error-context';

/** Keeps the error a control finds itself, so FormField can stay a Server Component. */
export function FormFieldRoot(props: Readonly<Field.Root.Props>) {
    const { invalid, ...rest } = props;
    const [controlError, setControlError] = useState<string>();

    return (
        <ControlErrorContext value={{ controlError, setControlError }}>
            <Field.Root invalid={invalid || !!controlError} {...rest} />
        </ControlErrorContext>
    );
}
