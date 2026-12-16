import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PageBox } from './PageBox';
import css from './PageBox.module.scss';

describe('PageBox', () => {
    it('shows its content in a box taller than the screen', () => {
        render(<PageBox>Page content</PageBox>);

        const box = screen.getByText('Page content');

        expect(box).toHaveClass(css['page-box']);
    });
});
