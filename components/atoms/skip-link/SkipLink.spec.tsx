import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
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
