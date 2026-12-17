// Generated from ColorSwatches.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from '@jest/globals';
import { ColorSwatches } from './ColorSwatches';

describe('ColorSwatches', () => {
    afterEach(() => {
        document.documentElement.style.removeProperty('--test-colour');
    });

    it('shows a swatch per token', () => {
        render(<ColorSwatches tokens={['--test-colour', '--test-other-colour']} />);

        const swatches = screen.getAllByRole('listitem');

        expect(swatches).toHaveLength(2);
    });

    it('shows each token with the value the page resolves it to', () => {
        document.documentElement.style.setProperty('--test-colour', '#ff0000');
        render(<ColorSwatches tokens={['--test-colour']} />);

        const name = screen.getByText('--test-colour');
        const value = screen.getByText('#ff0000');

        expect(name).toBeInTheDocument();
        expect(value).toBeInTheDocument();
    });
});
