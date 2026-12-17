// Generated from ContainingBlock.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { ContainingBlock } from './ContainingBlock';
import css from './ContainingBlock.module.scss';

describe('ContainingBlock', () => {
    it('renders its content in a box that positions it', () => {
        render(
            <ContainingBlock>
                <a href="#main">Skip to main content</a>
            </ContainingBlock>,
        );

        const link = screen.getByRole('link', { name: 'Skip to main content' });

        expect(link.parentElement).toHaveClass(css['containing-block']);
    });
});
