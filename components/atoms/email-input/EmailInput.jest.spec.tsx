// Generated from EmailInput.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { type FormEvent } from 'react';
import { Field } from '@base-ui/react/field';
import { runAxe } from '@/utils/run-axe';
import { EmailInput } from './EmailInput';
import { Form } from '../form/Form';
import { FormField } from '../form-field/FormField';
import inputCss from '../input/Input.module.scss';

const LABEL = 'Email address';
const SUBMIT = 'Send';
const INCOMPLETE_EMAIL = 'jane@';

describe('EmailInput', () => {
    it('is a text input with the email keyboard and autofill', () => {
        render(<EmailInput aria-label={LABEL} />);

        const input = screen.getByRole('textbox', { name: LABEL });

        expect(input).toHaveAttribute('type', 'text');
        expect(input).toHaveAttribute('inputmode', 'email');
        expect(input).toHaveAttribute('autocomplete', 'email');
        expect(input).toHaveAttribute('autocapitalize', 'none');
        expect(input).toHaveAttribute('spellcheck', 'false');
    });

    it('is an email input with nativeValidation', () => {
        render(<EmailInput aria-label={LABEL} nativeValidation />);

        const input = screen.getByRole('textbox', { name: LABEL });

        expect(input).toHaveAttribute('type', 'email');
    });

    it('leaves checking the email address to the app', async () => {
        const user = userEvent.setup();
        const onSubmit = jest.fn((event: FormEvent) => event.preventDefault());
        render(
            <Form onSubmit={onSubmit}>
                <FormField label={LABEL} control={<EmailInput name="email" defaultValue={INCOMPLETE_EMAIL} />} />
                <button type="submit">{SUBMIT}</button>
            </Form>,
        );

        const submitButton = screen.getByRole('button', { name: SUBMIT });

        await user.click(submitButton);

        expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    it('blocks the submit on an incomplete email address with nativeValidation', async () => {
        const user = userEvent.setup();
        const onSubmit = jest.fn((event: FormEvent) => event.preventDefault());
        render(
            <Form onSubmit={onSubmit}>
                <FormField
                    label={LABEL}
                    control={<EmailInput name="email" defaultValue={INCOMPLETE_EMAIL} nativeValidation />}
                />
                <button type="submit">{SUBMIT}</button>
            </Form>,
        );

        const submitButton = screen.getByRole('button', { name: SUBMIT });

        await user.click(submitButton);

        expect(onSubmit).not.toHaveBeenCalled();
    });

    it('shows its icon at the start', () => {
        render(<EmailInput aria-label={LABEL} />);

        const input = screen.getByRole('textbox', { name: LABEL });

        expect(input).toHaveClass(inputCss['with-icon'], inputCss['with-icon-start']);
    });

    it('passes props on to the input', () => {
        render(<EmailInput aria-label={LABEL} name="email" placeholder="name@example.com" disabled />);

        const input = screen.getByRole('textbox', { name: LABEL });

        expect(input).toHaveAttribute('name', 'email');
        expect(input).toHaveAttribute('placeholder', 'name@example.com');
        expect(input).toBeDisabled();
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <EmailInput aria-label={LABEL} />
                <EmailInput aria-label={LABEL} disabled />
                <Field.Root invalid>
                    <EmailInput aria-label={LABEL} />
                </Field.Root>
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
