// Generated from HeaderPlaceholder.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { HeaderPlaceholder } from './HeaderPlaceholder';
import css from './HeaderPlaceholder.module.scss';

describe('HeaderPlaceholder', () => {
    it('renders its content in a bar that positions it', () => {
        render(
            <HeaderPlaceholder>
                <button type="button">Menu</button>
            </HeaderPlaceholder>,
        );

        const button = screen.getByRole('button', { name: 'Menu' });

        expect(button.parentElement).toHaveClass(css['header-placeholder']);
    });
});
