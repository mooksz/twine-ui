// Generated from Surface.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from '@jest/globals';
import { Surface } from './Surface';
import css from './Surface.module.scss';

const CONTENT = 'Some content on a surface.';

describe('Surface', () => {
    it('renders a div by default', () => {
        render(<Surface>{CONTENT}</Surface>);

        const surface = screen.getByText(CONTENT);

        expect(surface.tagName).toBe('DIV');
    });

    it('renders the render element', () => {
        render(
            <Surface render={<section />} aria-label="Details">
                {CONTENT}
            </Surface>,
        );

        const surface = screen.getByRole('region', { name: 'Details' });

        expect(surface.tagName).toBe('SECTION');
    });

    it('takes the surface look', () => {
        render(<Surface>{CONTENT}</Surface>);

        const surface = screen.getByText(CONTENT);

        expect(surface).toHaveClass(css.surface);
    });

    it('takes the sm padding with padding sm', () => {
        render(<Surface padding="sm">{CONTENT}</Surface>);

        const surface = screen.getByText(CONTENT);

        expect(surface).toHaveClass(css['padding-sm']);
    });

    it('takes the md padding by default', () => {
        render(<Surface>{CONTENT}</Surface>);

        const surface = screen.getByText(CONTENT);

        expect(surface).toHaveClass(css['padding-md']);
    });

    it('takes the lg padding with padding lg', () => {
        render(<Surface padding="lg">{CONTENT}</Surface>);

        const surface = screen.getByText(CONTENT);

        expect(surface).toHaveClass(css['padding-lg']);
    });

    it('takes no padding with padding none', () => {
        render(<Surface padding="none">{CONTENT}</Surface>);

        const surface = screen.getByText(CONTENT);

        expect(surface).toHaveClass(css['padding-none']);
    });

    it('passes its props on to the element', () => {
        render(
            <Surface id="details" className="extra">
                {CONTENT}
            </Surface>,
        );

        const surface = screen.getByText(CONTENT);

        expect(surface).toHaveAttribute('id', 'details');
        expect(surface).toHaveClass(css.surface, 'extra');
    });

    it('passes its ref on to the div', () => {
        const ref = createRef<HTMLDivElement>();

        render(<Surface ref={ref}>{CONTENT}</Surface>);

        const surface = screen.getByText(CONTENT);

        expect(ref.current).toBe(surface);
    });

    it('passes its ref on to the render element', () => {
        const ref = createRef<HTMLElement>();

        render(
            <Surface render={<section />} ref={ref} aria-label="Details">
                {CONTENT}
            </Surface>,
        );

        const surface = screen.getByRole('region', { name: 'Details' });

        expect(ref.current).toBe(surface);
    });

    it('renders a list item with an li render element', () => {
        render(
            <ul>
                <Surface render={<li />}>{CONTENT}</Surface>
            </ul>,
        );

        const surface = screen.getByRole('listitem');

        expect(surface.tagName).toBe('LI');
    });
});
