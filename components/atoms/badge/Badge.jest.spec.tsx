// Generated from Badge.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { Badge } from './Badge';
import css from './Badge.module.scss';

const LABEL = 'New';

describe('Badge', () => {
    it('renders its children as text', () => {
        render(<Badge>{LABEL}</Badge>);

        const badge = screen.getByText(LABEL);

        expect(badge).toHaveClass(css.badge);
    });

    it('renders a span', () => {
        render(<Badge>{LABEL}</Badge>);

        const badge = screen.getByText(LABEL);

        expect(badge.tagName).toBe('SPAN');
    });

    it('passes its props on to the element', () => {
        render(
            <Badge id="status" className="extra">
                {LABEL}
            </Badge>,
        );

        const badge = screen.getByText(LABEL);

        expect(badge).toHaveAttribute('id', 'status');
        expect(badge).toHaveClass(css.badge, 'extra');
    });
});
