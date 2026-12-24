// Generated from Main.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { runAxe } from '@/utils/run-axe';
import { LayoutContext } from '@/providers/layout-provider/layout-context';
import { LayoutProvider } from '@/providers/layout-provider/LayoutProvider';
import { Main } from './Main';

describe('Main', () => {
    it('is the main landmark the skip link points to, around the page', () => {
        render(
            <Main>
                <p>Page</p>
            </Main>,
            { wrapper: LayoutProvider },
        );

        const main = screen.getByRole('main');
        const page = screen.getByText('Page');

        expect(main).toHaveAttribute('id', 'main');
        expect(main).toContainElement(page);
    });

    it('is inert while the mobile navigation is open', () => {
        render(
            <LayoutContext value={{ mobileNavigationOpen: true, setMobileNavigationOpen: () => {} }}>
                <Main>Page</Main>
            </LayoutContext>,
        );

        const main = screen.getByRole('main');

        expect(main).toHaveAttribute('inert');
    });

    it('is not inert while the mobile navigation is closed', () => {
        render(<Main>Page</Main>, { wrapper: LayoutProvider });

        const main = screen.getByRole('main');

        expect(main).not.toHaveAttribute('inert');
    });

    it('passes its data attributes on to the main landmark', () => {
        render(<Main data-track="order">Page</Main>, { wrapper: LayoutProvider });

        const main = screen.getByRole('main');

        expect(main).toHaveAttribute('data-track', 'order');
    });

    it('has no accessibility violations', async () => {
        render(<Main>Page</Main>, { wrapper: LayoutProvider });

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
