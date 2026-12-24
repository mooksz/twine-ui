// Generated from EmailInput.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { Field } from '@base-ui/react/field';
import { runAxe } from '@/utils/run-axe';
import { EmailInput } from './EmailInput';
import inputCss from '../input/Input.module.scss';

const LABEL = 'Email address';

describe('EmailInput', () => {
    it('renders an email textbox', () => {
        render(<EmailInput aria-label={LABEL} />);

        const input = screen.getByRole('textbox', { name: LABEL });

        expect(input).toHaveAttribute('type', 'email');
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
