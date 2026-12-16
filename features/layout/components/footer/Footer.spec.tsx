import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LayoutProvider } from '@/providers/layout-provider/LayoutProvider';
import { Footer } from './Footer';

describe('Footer', () => {
    it('is the page’s contentinfo landmark', () => {
        render(<Footer />, { wrapper: LayoutProvider });

        const footer = screen.queryByRole('contentinfo');

        expect(footer).toBeInTheDocument();
    });
});
