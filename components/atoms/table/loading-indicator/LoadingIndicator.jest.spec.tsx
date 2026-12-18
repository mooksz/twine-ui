// Generated from LoadingIndicator.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { dictionary } from '@/dictionary/dictionary';
import { LoadingIndicator } from './LoadingIndicator';

describe('LoadingIndicator', () => {
    it('shows an animation hidden from screen readers, with a message only they get', () => {
        const { container } = render(<LoadingIndicator />);

        const spinner = container.querySelector('svg');
        const message = screen.getByText(dictionary('table.loading'));

        expect(spinner).toHaveAttribute('aria-hidden', 'true');
        expect(message).toHaveClass('sr-only');
    });
});
