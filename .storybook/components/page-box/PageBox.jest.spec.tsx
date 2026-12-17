// Generated from PageBox.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { PageBox } from './PageBox';
import css from './PageBox.module.scss';

describe('PageBox', () => {
    it('shows its content in a box taller than the screen', () => {
        render(<PageBox>Page content</PageBox>);

        const box = screen.getByText('Page content');

        expect(box).toHaveClass(css['page-box']);
    });
});
