// Generated from ErrorMessage.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { runAxe } from '@/utils/run-axe';
import { ErrorMessage } from './ErrorMessage';
import css from './ErrorMessage.module.scss';

const MESSAGE = 'Enter a valid email address.';

describe('ErrorMessage', () => {
    it('renders the message as a paragraph, next to a decorative error icon', () => {
        render(<ErrorMessage>{MESSAGE}</ErrorMessage>);

        const error = screen.getByText(MESSAGE);
        const [icon] = error.children;

        expect(error.tagName).toBe('P');
        expect(error).toHaveTextContent(MESSAGE);
        expect(icon).toHaveAttribute('aria-hidden', 'true');
    });

    it('gives a field that points to it just the message as its description', () => {
        render(
            <>
                <input aria-label="Email address" aria-describedby="email-error" />
                <ErrorMessage id="email-error">{MESSAGE}</ErrorMessage>
            </>,
        );

        const emailInput = screen.getByRole('textbox', { name: 'Email address' });

        expect(emailInput).toHaveAccessibleDescription(MESSAGE);
    });

    it('passes its props on to the element', () => {
        render(
            <ErrorMessage id="email-error" className="extra">
                {MESSAGE}
            </ErrorMessage>,
        );

        const error = screen.getByText(MESSAGE);

        expect(error).toHaveAttribute('id', 'email-error');
        expect(error).toHaveClass(css['error-message'], 'extra');
    });

    it('has no accessibility violations', async () => {
        render(<ErrorMessage>{MESSAGE}</ErrorMessage>);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
