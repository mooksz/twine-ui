import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { dictionary } from '@/dictionary/dictionary';
import { LoadingIndicator } from './LoadingIndicator';
import css from './LoadingIndicator.module.scss';

describe('LoadingIndicator', () => {
    it('shows an animation hidden from screen readers, with a message only they get', () => {
        const { container } = render(<LoadingIndicator />);

        const spinner = container.querySelector('svg');
        const message = screen.getByText(dictionary('table.loading'));

        expect(spinner).toHaveClass(css.spinner);
        expect(spinner).toHaveAttribute('aria-hidden', 'true');
        expect(message).toHaveClass('sr-only');
    });
});
