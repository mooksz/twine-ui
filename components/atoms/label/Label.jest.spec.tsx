// Generated from Label.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { Fieldset } from '@base-ui/react/fieldset';
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { runAxe } from '@/utils/run-axe';
import { Label } from './Label';
import css from './Label.module.scss';
import { dictionary } from '@/dictionary/dictionary';

const EMAIL_ADDRESS = 'Email address';
const EXTRAS = 'Extras';
const OPTIONAL_MARKER = `(${dictionary('label.optional')})`;

describe('Label', () => {
    it('renders a label with its children that names the control it points to', () => {
        render(
            <>
                <Label htmlFor="email" required>
                    {EMAIL_ADDRESS}
                </Label>
                <input id="email" />
            </>,
        );

        const label = screen.getByText(EMAIL_ADDRESS);
        const emailInput = screen.getByRole('textbox');

        expect(label.tagName).toBe('LABEL');
        expect(label).toHaveAttribute('for', 'email');
        expect(emailInput).toHaveAccessibleName(EMAIL_ADDRESS);
    });

    it('ends the name of the control it points to with the optional marker when not required', () => {
        render(
            <>
                <Label htmlFor="email">{EMAIL_ADDRESS}</Label>
                <input id="email" />
            </>,
        );

        const emailInput = screen.getByRole('textbox');
        const optionalMarker = screen.getByText(OPTIONAL_MARKER);

        expect(emailInput).toHaveAccessibleName(`${EMAIL_ADDRESS} ${OPTIONAL_MARKER}`);
        expect(optionalMarker).toHaveClass(css['optional-marker']);
    });

    it('has no optional marker when required', () => {
        render(<Label required>{EMAIL_ADDRESS}</Label>);

        const optionalMarker = screen.queryByText(OPTIONAL_MARKER);

        expect(optionalMarker).not.toBeInTheDocument();
    });

    it('has no optional marker with hideOptionalMarker, also when not required', () => {
        render(<Label hideOptionalMarker>{EMAIL_ADDRESS}</Label>);

        const optionalMarker = screen.queryByText(OPTIONAL_MARKER);

        expect(optionalMarker).not.toBeInTheDocument();
    });

    it('renders a div that names its fieldset as a fieldset label', () => {
        render(
            <Fieldset.Root>
                <Fieldset.Legend
                    render={
                        <Label asFieldsetLabel required>
                            {EXTRAS}
                        </Label>
                    }
                />
            </Fieldset.Root>,
        );

        const fieldsetLabel = screen.getByText(EXTRAS);
        const fieldset = screen.getByRole('group');

        expect(fieldsetLabel.tagName).toBe('DIV');
        expect(fieldset).toHaveAccessibleName(EXTRAS);
    });

    it('looks read-only with readOnly', () => {
        render(<Label readOnly>{EMAIL_ADDRESS}</Label>);

        const label = screen.getByText(EMAIL_ADDRESS);

        expect(label).toHaveClass(css['read-only']);
    });

    it('looks read-only with readOnly as a fieldset label', () => {
        render(
            <Label asFieldsetLabel readOnly>
                {EXTRAS}
            </Label>,
        );

        const fieldsetLabel = screen.getByText(EXTRAS);

        expect(fieldsetLabel).toHaveClass(css['read-only']);
    });

    it('passes its ref on to the label', () => {
        const ref = createRef<HTMLLabelElement>();

        render(<Label ref={ref}>{EMAIL_ADDRESS}</Label>);

        const label = screen.getByText(EMAIL_ADDRESS);

        expect(ref.current).toBe(label);
    });

    it('passes its ref on to the div as a fieldset label', () => {
        const ref = createRef<HTMLDivElement>();

        render(
            <Label asFieldsetLabel ref={ref}>
                {EXTRAS}
            </Label>,
        );

        const fieldsetLabel = screen.getByText(EXTRAS);

        expect(ref.current).toBe(fieldsetLabel);
    });

    it('passes its own props on to the element', () => {
        render(
            <Label id="email-label" className="extra">
                {EMAIL_ADDRESS}
            </Label>,
        );

        const label = screen.getByText(EMAIL_ADDRESS);

        expect(label).toHaveAttribute('id', 'email-label');
        expect(label).toHaveClass(css.label, 'extra');
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <Label htmlFor="email">{EMAIL_ADDRESS}</Label>
                <input id="email" />
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
