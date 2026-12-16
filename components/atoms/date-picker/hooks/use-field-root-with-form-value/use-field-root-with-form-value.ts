import { useFieldRootContext, type FieldRootContextType } from '@base-ui/react/internals/field-root-context';
import { useLayoutEffect, useMemo, useRef } from 'react';
import type { FormValue } from '../../types/form-value';

/**
 * Base UI's Field context, for a Field.Control whose value Form's onFormSubmit gets as formValue instead of the
 * input's text. Without a formValue, it's the Field context as is.
 */
export function useFieldRootWithFormValue(formValue?: FormValue): FieldRootContextType {
    const fieldRootContext = useFieldRootContext();
    const formValueRef = useRef(formValue);
    const hasFormValue = formValue !== undefined;

    useLayoutEffect(() => {
        formValueRef.current = formValue;
    });

    return useMemo(() => {
        if (!hasFormValue) return fieldRootContext;

        // Form builds onFormSubmit's values from each registration's getValue.
        return {
            ...fieldRootContext,
            registerFieldControl(source, registration) {
                const formValueRegistration = registration && { ...registration, getValue: () => formValueRef.current };

                fieldRootContext.registerFieldControl(source, formValueRegistration);
            },
        };
    }, [fieldRootContext, hasFormValue]);
}
