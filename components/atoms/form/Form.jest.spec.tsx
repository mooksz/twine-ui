// Generated from Form.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { type FormEvent, useState } from 'react';
import { runAxe } from '@/utils/run-axe';
import { Form } from './Form';
import { Button } from '../button/Button';
import { FormField } from '../form-field/FormField';
import { Input } from '../input/Input';

const FORM_NAME = 'Contact';
const EMAIL_LABEL = 'Email address';
const EMAIL_ERROR = 'This email address is already in use.';
const NAME_LABEL = 'Name';
const NAME_ERROR = 'Enter your name.';
const EMAIL = 'jane@example.com';
const SUBMIT = 'Send';

function AppValidatedForm() {
    const [errors, setErrors] = useState<Record<string, string>>({});

    function onSubmitForm(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setErrors({ name: NAME_ERROR, email: EMAIL_ERROR });
    }

    return (
        <Form errors={errors} onSubmit={onSubmitForm}>
            <FormField label={NAME_LABEL} control={<Input name="name" />} />
            <FormField label={EMAIL_LABEL} control={<Input name="email" />} />
            <Button type="submit">{SUBMIT}</Button>
        </Form>
    );
}

describe('Form', () => {
    it('renders a form with its children', () => {
        render(
            <Form aria-label={FORM_NAME} className="extra">
                <FormField label={EMAIL_LABEL} control={<Input name="email" required />} />
            </Form>,
        );

        const form = screen.getByRole('form', { name: FORM_NAME });
        const emailInput = screen.getByLabelText(EMAIL_LABEL);

        expect(form).toHaveClass('extra');
        expect(form).toContainElement(emailInput);
    });

    it("shows its errors on the field with the error's name only", () => {
        render(
            <Form errors={{ email: EMAIL_ERROR }}>
                <FormField label={NAME_LABEL} control={<Input name="name" required />} />
                <FormField label={EMAIL_LABEL} control={<Input name="email" required />} />
            </Form>,
        );

        const nameInput = screen.getByLabelText(NAME_LABEL);
        const emailInput = screen.getByLabelText(EMAIL_LABEL);

        expect(emailInput).toHaveAttribute('aria-invalid', 'true');
        expect(emailInput).toHaveAccessibleDescription(EMAIL_ERROR);
        expect(nameInput).not.toHaveAttribute('aria-invalid');
        expect(nameInput).not.toHaveAccessibleDescription();
    });

    it("clears a field's error when that field changes, and keeps the others", async () => {
        const user = userEvent.setup();
        render(
            <Form errors={{ email: EMAIL_ERROR, name: NAME_ERROR }}>
                <FormField label={NAME_LABEL} control={<Input name="name" required />} />
                <FormField label={EMAIL_LABEL} control={<Input name="email" required />} />
            </Form>,
        );

        const nameInput = screen.getByLabelText(NAME_LABEL);
        const emailInput = screen.getByLabelText(EMAIL_LABEL);
        const errorMessage = screen.getByText(EMAIL_ERROR);

        await user.type(emailInput, 'a');

        expect(errorMessage).not.toBeInTheDocument();
        expect(emailInput).not.toHaveAttribute('aria-invalid');
        expect(nameInput).toHaveAttribute('aria-invalid', 'true');
        expect(nameInput).toHaveAccessibleDescription(NAME_ERROR);
    });

    it.each([{ email: '' }, { email: [''] }])(
        'marks the field invalid without a message for the errors %j, and focuses it on submit',
        async errors => {
            const user = userEvent.setup();
            const handleFormSubmit = jest.fn();
            render(
                <Form errors={errors} onFormSubmit={handleFormSubmit}>
                    <FormField label={EMAIL_LABEL} control={<Input name="email" />} />
                    <Button type="submit">{SUBMIT}</Button>
                </Form>,
            );

            const emailInput = screen.getByLabelText(EMAIL_LABEL);
            const submitButton = screen.getByRole('button', { name: SUBMIT });

            await user.click(submitButton);

            expect(emailInput).toHaveAttribute('aria-invalid', 'true');
            expect(emailInput).not.toHaveAccessibleDescription();
            expect(emailInput).toHaveFocus();
            expect(handleFormSubmit).not.toHaveBeenCalled();
        },
    );

    it.each([{ email: undefined }, { email: null }, { email: [] }])(
        "doesn't mark the field invalid for the errors %j",
        errors => {
            render(
                <Form errors={errors}>
                    <FormField label={EMAIL_LABEL} control={<Input name="email" />} />
                </Form>,
            );

            const emailInput = screen.getByLabelText(EMAIL_LABEL);

            expect(emailInput).not.toHaveAttribute('aria-invalid');
        },
    );

    it('keeps an error cleared after an edit when the page renders again with the same errors', async () => {
        const user = userEvent.setup();
        const errors = { email: EMAIL_ERROR };
        const { rerender } = render(
            <Form errors={errors}>
                <FormField label={EMAIL_LABEL} control={<Input name="email" />} />
            </Form>,
        );

        const emailInput = screen.getByLabelText(EMAIL_LABEL);

        await user.type(emailInput, 'a');

        rerender(
            <Form errors={errors}>
                <FormField label={EMAIL_LABEL} control={<Input name="email" />} />
            </Form>,
        );

        expect(emailInput).not.toHaveAttribute('aria-invalid');
    });

    it("submits the fields' values", async () => {
        const user = userEvent.setup();
        const handleFormSubmit = jest.fn();
        render(
            <Form onFormSubmit={handleFormSubmit}>
                <FormField label={EMAIL_LABEL} control={<Input name="email" required />} />
                <Button type="submit">{SUBMIT}</Button>
            </Form>,
        );

        const emailInput = screen.getByLabelText(EMAIL_LABEL);
        const submitButton = screen.getByRole('button', { name: SUBMIT });

        await user.type(emailInput, EMAIL);
        await user.click(submitButton);

        expect(handleFormSubmit).toHaveBeenCalledTimes(1);
        expect(handleFormSubmit).toHaveBeenCalledWith({ email: EMAIL }, expect.anything());
    });

    it('focuses the first invalid field when the app sets errors on submit', async () => {
        const user = userEvent.setup();
        render(<AppValidatedForm />);

        const nameInput = screen.getByLabelText(NAME_LABEL);
        const submitButton = screen.getByRole('button', { name: SUBMIT });

        await user.click(submitButton);

        expect(nameInput).toHaveFocus();
        expect(nameInput).toHaveAccessibleDescription(NAME_ERROR);
    });

    it('leaves the validation to the browser with noValidate={false}', async () => {
        const user = userEvent.setup();
        const handleFormSubmit = jest.fn();
        render(
            <Form aria-label={FORM_NAME} noValidate={false} onFormSubmit={handleFormSubmit}>
                <FormField label={EMAIL_LABEL} control={<Input name="email" required />} />
                <Button type="submit">{SUBMIT}</Button>
            </Form>,
        );

        const form = screen.getByRole('form', { name: FORM_NAME });
        const submitButton = screen.getByRole('button', { name: SUBMIT });

        await user.click(submitButton);

        expect(form).not.toHaveAttribute('novalidate');
        expect(handleFormSubmit).not.toHaveBeenCalled();
    });

    it("doesn't submit while a field is invalid", async () => {
        const user = userEvent.setup();
        const handleFormSubmit = jest.fn();
        render(
            <Form onFormSubmit={handleFormSubmit}>
                <FormField label={EMAIL_LABEL} control={<Input name="email" required />} />
                <Button type="submit">{SUBMIT}</Button>
            </Form>,
        );

        const submitButton = screen.getByRole('button', { name: SUBMIT });

        await user.click(submitButton);

        expect(handleFormSubmit).not.toHaveBeenCalled();
    });

    it('has no accessibility violations', async () => {
        render(
            <Form aria-label={FORM_NAME} errors={{ email: EMAIL_ERROR }}>
                <FormField label={EMAIL_LABEL} control={<Input name="email" required />} />
                <Button type="submit">{SUBMIT}</Button>
            </Form>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
