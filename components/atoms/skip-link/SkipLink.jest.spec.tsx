// Generated from SkipLink.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { runAxe } from '@/utils/run-axe';
import { DICTIONARIES } from '@/dictionary/dictionaries';
import { SkipLink } from './SkipLink';

const { t } = DICTIONARIES.en;

describe('SkipLink', () => {
    it('links to the main content', () => {
        render(<SkipLink />);

        const skipLink = screen.getByRole('link', { name: t('skipLink.label') });

        expect(skipLink).toHaveAttribute('href', '#main');
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <SkipLink />
                <main id="main">Page</main>
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
