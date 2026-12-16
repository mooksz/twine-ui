import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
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
