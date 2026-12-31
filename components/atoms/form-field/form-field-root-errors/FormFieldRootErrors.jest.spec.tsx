// Generated from FormFieldRootErrors.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { Field } from '@base-ui/react/field';
import { render, screen } from '@testing-library/react';
import { Form } from '../../form/Form';
import { ControlErrorContext } from '../form-field-root/control-error-context';
import { FormFieldRootErrors } from './FormFieldRootErrors';
import type { FieldError } from '@/types/field-error';

const FIELD_ERROR = 'Choose a date in June.';
const CONTROL_ERROR = 'This date is not available.';
const FORM_ERROR = 'This date is already booked.';

type DateFieldProps = {
    error?: FieldError;
    controlErrors?: string[];
};

function DateField(props: Readonly<DateFieldProps>) {
    const { error, controlErrors } = props;

    return (
        <Form errors={{ date: FORM_ERROR }}>
            <ControlErrorContext value={{ controlErrors }}>
                <Field.Root>
                    <Field.Control name="date" />
                    <FormFieldRootErrors error={error} />
                </Field.Root>
            </ControlErrorContext>
        </Form>
    );
}

describe('FormFieldRootErrors', () => {
    it("shows the control's own error between the field's error and Form's", () => {
        render(<DateField error={FIELD_ERROR} controlErrors={[CONTROL_ERROR]} />);

        const control = screen.getByRole('textbox');

        expect(control).toHaveAccessibleDescription(`${FIELD_ERROR} ${CONTROL_ERROR} ${FORM_ERROR}`);
    });

    it("shows only Form's error without an error of the field or its control", () => {
        render(<DateField />);

        const control = screen.getByRole('textbox');

        expect(control).toHaveAccessibleDescription(FORM_ERROR);
    });
});
