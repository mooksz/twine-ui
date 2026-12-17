// Generated from Separator.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { Separator } from './Separator';
import css from './Separator.module.scss';

describe('Separator', () => {
    it('renders a horizontal separator by default', () => {
        render(<Separator aria-label="Section break" />);

        const separator = screen.getByRole('separator', { name: 'Section break' });

        expect(separator).toHaveAttribute('aria-orientation', 'horizontal');
    });

    it('renders a vertical separator when vertical', () => {
        render(<Separator orientation="vertical" aria-label="Section break" />);

        const separator = screen.getByRole('separator', { name: 'Section break' });

        expect(separator).toHaveAttribute('aria-orientation', 'vertical');
    });

    it('passes its props on to the element', () => {
        render(<Separator id="section-break" className="extra" aria-label="Section break" />);

        const separator = screen.getByRole('separator', { name: 'Section break' });

        expect(separator).toHaveAttribute('id', 'section-break');
        expect(separator).toHaveClass(css.separator, 'extra');
    });
});
