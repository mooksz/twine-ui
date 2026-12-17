// Generated from FooterElement.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { LayoutContext } from '@/providers/layout-provider/layout-context';
import { LayoutProvider } from '@/providers/layout-provider/LayoutProvider';
import { FooterElement } from './FooterElement';

describe('FooterElement', () => {
    it('is a contentinfo landmark around its content', () => {
        render(<FooterElement>Content</FooterElement>, { wrapper: LayoutProvider });

        const footer = screen.getByRole('contentinfo');

        expect(footer).toHaveTextContent('Content');
    });

    it('is inert while the mobile navigation is open', () => {
        render(
            <LayoutContext value={{ mobileNavigationOpen: true, setMobileNavigationOpen: () => {} }}>
                <FooterElement>Content</FooterElement>
            </LayoutContext>,
        );

        const footer = screen.getByRole('contentinfo');

        expect(footer).toHaveAttribute('inert');
    });

    it('is not inert while the mobile navigation is closed', () => {
        render(<FooterElement>Content</FooterElement>, { wrapper: LayoutProvider });

        const footer = screen.getByRole('contentinfo');

        expect(footer).not.toHaveAttribute('inert');
    });

    it('adds its className to the footer', () => {
        render(<FooterElement className="custom-footer">Content</FooterElement>, { wrapper: LayoutProvider });

        const footer = screen.getByRole('contentinfo');

        expect(footer).toHaveClass('custom-footer');
    });
});
