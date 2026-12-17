// Generated from SitePageStyles.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { FONT_VARIABLES } from '@/styles/fonts';
import { SitePageStyles } from './SitePageStyles';
import css from './SitePageStyles.module.scss';

function renderStory(docsPage: boolean) {
    render(
        <SitePageStyles docsPage={docsPage}>
            <p>Story</p>
        </SitePageStyles>,
    );

    return screen.getByText('Story');
}

describe('SitePageStyles', () => {
    it('puts the font variables on <html>, as the root layout does', () => {
        renderStory(false);

        expect(document.documentElement).toHaveClass(...FONT_VARIABLES);
    });

    it('puts a story on a docs page on the page background', () => {
        const story = renderStory(true);

        expect(story.parentElement).toHaveClass(css['site-page-styles']);
    });

    it('leaves a story on its own canvas as it is, on the page body', () => {
        const story = renderStory(false);

        expect(story.parentElement).not.toHaveClass(css['site-page-styles']);
    });
});
