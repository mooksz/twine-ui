// Generated from PhoneInput.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { Field } from '@base-ui/react/field';
import { runAxe } from '@/utils/run-axe';
import { PhoneInput } from './PhoneInput';
import inputCss from '../input/Input.module.scss';

const LABEL = 'Phone number';

describe('PhoneInput', () => {
    it('renders a phone number textbox', () => {
        render(<PhoneInput aria-label={LABEL} />);

        const input = screen.getByRole('textbox', { name: LABEL });

        expect(input).toHaveAttribute('type', 'tel');
    });

    it('shows its icon at the start', () => {
        render(<PhoneInput aria-label={LABEL} />);

        const input = screen.getByRole('textbox', { name: LABEL });

        expect(input).toHaveClass(inputCss['with-icon'], inputCss['with-icon-start']);
    });

    it('passes props on to the input', () => {
        render(<PhoneInput aria-label={LABEL} name="phone" placeholder="(555) 123-4567" disabled />);

        const input = screen.getByRole('textbox', { name: LABEL });

        expect(input).toHaveAttribute('name', 'phone');
        expect(input).toHaveAttribute('placeholder', '(555) 123-4567');
        expect(input).toBeDisabled();
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <PhoneInput aria-label={LABEL} />
                <PhoneInput aria-label={LABEL} disabled />
                <Field.Root invalid>
                    <PhoneInput aria-label={LABEL} />
                </Field.Root>
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
