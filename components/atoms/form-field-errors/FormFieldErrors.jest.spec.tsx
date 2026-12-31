// Generated from FormFieldErrors.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { Field } from '@base-ui/react/field';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { runAxe } from '@/utils/run-axe';
import { toErrorList } from '@/utils/to-error-list';
import type { FieldError } from '@/types/field-error';
import errorMessageCss from '../error-message/ErrorMessage.module.scss';
import { Form } from '../form/Form';
import { FormFieldErrors } from './FormFieldErrors';
import css from './FormFieldErrors.module.scss';

const LABEL = 'Email address';
const FORM_ERROR = 'This email address is already in use.';
const FIELD_ERROR = 'Use your work email address.';
const REQUIRED_ERROR = 'Enter an email address.';
const NAME_ERROR = 'Enter your name.';

type EmailFieldProps = {
    errors: Record<string, FieldError>;
    name?: string;
    error?: FieldError;
};

function EmailField(props: Readonly<EmailFieldProps>) {
    const { errors, name = 'email', error } = props;

    return (
        <Form errors={errors}>
            <Field.Root invalid={toErrorList(error).length > 0}>
                <Field.Label>{LABEL}</Field.Label>
                <Field.Control name={name} defaultValue="jane@example.com" />
                <FormFieldErrors error={error} />
            </Field.Root>
        </Form>
    );
}

describe('FormFieldErrors', () => {
    it("shows Form's error for the field's name", () => {
        render(<EmailField errors={{ email: FORM_ERROR }} />);

        const labelledControl = screen.getByLabelText(LABEL);

        expect(labelledControl).toHaveAttribute('aria-invalid', 'true');
        expect(labelledControl).toHaveAccessibleDescription(FORM_ERROR);
    });

    it("clears Form's error when the visitor edits the field", async () => {
        const user = userEvent.setup();
        render(<EmailField errors={{ email: FORM_ERROR }} />);

        const labelledControl = screen.getByLabelText(LABEL);

        await user.type(labelledControl, 'x');

        const formErrorMessage = screen.queryByText(FORM_ERROR);

        expect(labelledControl).not.toHaveAttribute('aria-invalid');
        expect(formErrorMessage).not.toBeInTheDocument();
    });

    it("shows nothing for another field's error", () => {
        render(<EmailField errors={{ name: NAME_ERROR }} />);

        const labelledControl = screen.getByLabelText(LABEL);

        expect(labelledControl).not.toHaveAccessibleDescription();
    });

    it('shows nothing for a name that only exists on Object.prototype', () => {
        render(<EmailField errors={{}} name="toString" />);

        const labelledControl = screen.getByLabelText(LABEL);

        // An error element, even an empty one, would describe the control.
        expect(labelledControl).not.toHaveAttribute('aria-describedby');
    });

    it('shows each of several Form errors as a message of its own, after the field error', () => {
        render(<EmailField errors={{ email: [FORM_ERROR, REQUIRED_ERROR] }} error={FIELD_ERROR} />);

        const fieldErrorMessage = screen.getByText(FIELD_ERROR);
        const formErrorMessage = screen.getByText(FORM_ERROR);
        const requiredErrorMessage = screen.getByText(REQUIRED_ERROR);

        expect(formErrorMessage).toHaveClass(errorMessageCss['error-message']);
        expect(requiredErrorMessage).toHaveClass(errorMessageCss['error-message']);
        expect(fieldErrorMessage.nextElementSibling).toBe(formErrorMessage);
        expect(formErrorMessage.nextElementSibling).toBe(requiredErrorMessage);
    });

    it("shows a field error that's also one of Form's errors once", () => {
        render(<EmailField errors={{ email: [FORM_ERROR, REQUIRED_ERROR] }} error={FORM_ERROR} />);

        const labelledControl = screen.getByLabelText(LABEL);

        expect(labelledControl).toHaveAccessibleDescription(`${FORM_ERROR} ${REQUIRED_ERROR}`);
    });

    it('hides the element around the messages for a Form error without a text', () => {
        render(<EmailField errors={{ email: [''] }} />);

        const labelledControl = screen.getByLabelText(LABEL);
        const errors = labelledControl.nextElementSibling;

        expect(errors).not.toBeVisible();
    });

    it('shows no empty message next to the field error', () => {
        render(<EmailField errors={{}} error={FIELD_ERROR} />);

        const fieldErrorMessage = screen.getByText(FIELD_ERROR);

        expect(fieldErrorMessage.nextElementSibling).toBeNull();
    });

    it("shows the browser's message for a failed native check, after the field error", async () => {
        const user = userEvent.setup();
        render(
            <Field.Root invalid validationMode="onBlur">
                <Field.Label>{LABEL}</Field.Label>
                <Field.Control type="email" />
                <FormFieldErrors error={FIELD_ERROR} />
            </Field.Root>,
        );

        const labelledControl = screen.getByLabelText<HTMLInputElement>(LABEL);

        await user.type(labelledControl, 'jane@');
        await user.tab();

        expect(labelledControl).toHaveAccessibleDescription(`${FIELD_ERROR} ${labelledControl.validationMessage}`);
    });

    it('shows each of several field errors, before a different Form error', () => {
        render(<EmailField errors={{ email: FORM_ERROR }} error={[FIELD_ERROR, REQUIRED_ERROR]} />);

        const labelledControl = screen.getByLabelText(LABEL);
        const fieldErrorMessage = screen.getByText(FIELD_ERROR);
        const requiredErrorMessage = screen.getByText(REQUIRED_ERROR);
        const formErrorMessage = screen.getByText(FORM_ERROR);

        expect(labelledControl).toHaveAccessibleDescription(`${FIELD_ERROR} ${REQUIRED_ERROR} ${FORM_ERROR}`);
        expect(fieldErrorMessage.nextElementSibling).toBe(requiredErrorMessage);
        expect(requiredErrorMessage.nextElementSibling).toBe(formErrorMessage);
    });

    it('shows the field error', () => {
        render(<EmailField errors={{}} error={FIELD_ERROR} />);

        const labelledControl = screen.getByLabelText(LABEL);

        expect(labelledControl).toHaveAccessibleDescription(FIELD_ERROR);
    });

    it('shows the field error without a Form', () => {
        render(
            <Field.Root invalid>
                <Field.Label>{LABEL}</Field.Label>
                <Field.Control name="email" defaultValue="jane@example.com" />
                <FormFieldErrors error={FIELD_ERROR} />
            </Field.Root>,
        );

        const labelledControl = screen.getByLabelText(LABEL);

        expect(labelledControl).toHaveAccessibleDescription(FIELD_ERROR);
    });

    it("describes the field error before Form's when the field error arrives later", () => {
        const { rerender } = render(<EmailField errors={{ email: FORM_ERROR }} />);

        rerender(<EmailField errors={{ email: FORM_ERROR }} error={FIELD_ERROR} />);

        const labelledControl = screen.getByLabelText(LABEL);

        expect(labelledControl).toHaveAccessibleDescription(`${FIELD_ERROR} ${FORM_ERROR}`);
    });

    it("describes the field error before Form's when Form's error arrives later", () => {
        const { rerender } = render(<EmailField errors={{}} error={FIELD_ERROR} />);

        rerender(<EmailField errors={{ email: FORM_ERROR }} error={FIELD_ERROR} />);

        const labelledControl = screen.getByLabelText(LABEL);

        expect(labelledControl).toHaveAccessibleDescription(`${FIELD_ERROR} ${FORM_ERROR}`);
    });

    it("shows the field error before Form's, and keeps it when the visitor edits the field", async () => {
        const user = userEvent.setup();
        render(<EmailField errors={{ email: FORM_ERROR }} error={FIELD_ERROR} />);

        const labelledControl = screen.getByLabelText(LABEL);
        const fieldErrorMessage = screen.getByText(FIELD_ERROR);
        const formErrorMessage = screen.getByText(FORM_ERROR);

        expect(labelledControl).toHaveAccessibleDescription(`${FIELD_ERROR} ${FORM_ERROR}`);
        expect(fieldErrorMessage.nextElementSibling).toBe(formErrorMessage);

        await user.type(labelledControl, 'x');

        const fieldErrorMessageAfterEdit = screen.queryByText(FIELD_ERROR);
        const formErrorMessageAfterEdit = screen.queryByText(FORM_ERROR);

        expect(labelledControl).toHaveAccessibleDescription(FIELD_ERROR);
        expect(fieldErrorMessageAfterEdit).toBeInTheDocument();
        expect(formErrorMessageAfterEdit).not.toBeInTheDocument();
    });

    it('adds its className to the element around the messages', () => {
        render(
            <Field.Root invalid>
                <FormFieldErrors error={FIELD_ERROR} className="extra" />
            </Field.Root>,
        );

        const fieldErrorMessage = screen.getByText(FIELD_ERROR);
        const errors = fieldErrorMessage.parentElement;

        expect(errors).toHaveClass(css['form-field-errors'], 'extra');
    });

    it('passes its id and data attributes on to the element around the messages', () => {
        render(
            <Field.Root invalid>
                <FormFieldErrors error={FIELD_ERROR} id="own-id" data-track="order" />
            </Field.Root>,
        );

        const fieldErrorMessage = screen.getByText(FIELD_ERROR);
        const errors = fieldErrorMessage.parentElement;

        expect(errors).toHaveAttribute('id', 'own-id');
        expect(errors).toHaveAttribute('data-track', 'order');
    });

    it('has no accessibility violations', async () => {
        render(<EmailField errors={{ email: FORM_ERROR }} error={FIELD_ERROR} />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
