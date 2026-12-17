// Generated from ScrollBox.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { ScrollBox } from './ScrollBox';
import css from './ScrollBox.module.scss';

describe('ScrollBox', () => {
    it('shows its content in a scrolling box', () => {
        render(<ScrollBox>Long content</ScrollBox>);

        const box = screen.getByText('Long content');

        expect(box).toHaveClass(css['scroll-box']);
    });
});
