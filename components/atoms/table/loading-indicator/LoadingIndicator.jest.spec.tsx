// Generated from LoadingIndicator.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { getDictionary } from '@/utils/get-dictionary';
import { LoadingIndicator } from './LoadingIndicator';

const { t } = getDictionary();

describe('LoadingIndicator', () => {
    it('shows an animation hidden from screen readers, with a message only they get', () => {
        const { container } = render(<LoadingIndicator />);

        const spinner = container.querySelector('svg');
        const message = screen.getByText(t('table.loading'));

        expect(spinner).toHaveAttribute('aria-hidden', 'true');
        expect(message).toHaveClass('sr-only');
    });
});
