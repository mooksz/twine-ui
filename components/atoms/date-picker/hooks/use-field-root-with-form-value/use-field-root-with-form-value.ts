import { useFieldRootContext, type FieldRootContextType } from '@base-ui/react/internals/field-root-context';
import { useLayoutEffect, useMemo, useRef } from 'react';
import type { FormValue } from '../../types/form-value';

/**
 * Gives Form's onFormSubmit all the chosen dates of a DatePicker.
 *
 * Form reads one text value per field, from its input. That's enough for a single date, but not for multiple dates or
 * a range. With a formValue, Form gets that instead: `['2030-06-15', '2030-06-20']`, or
 * `{ from: '2030-06-15', to: '2030-06-20' }`.
 *
 * Returns Base UI's Field context, to put around the Field.Control. Without a formValue, the context is unchanged.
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
