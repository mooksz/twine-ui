// Generated from page.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import Home from './page';

describe('Home', () => {
    it('renders the page heading', () => {
        render(<Home />);

        const heading = screen.getByRole('heading', { level: 1 });

        expect(heading).toHaveTextContent('Welcome');
    });
});
