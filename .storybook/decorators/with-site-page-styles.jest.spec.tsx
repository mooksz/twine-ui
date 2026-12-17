// Generated from with-site-page-styles.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import type { StoryContext } from '@storybook/nextjs';
import { describe, expect, it } from '@jest/globals';
import css from '../components/site-page-styles/SitePageStyles.module.scss';
import { withSitePageStyles } from './with-site-page-styles';

function renderStory(viewMode: StoryContext['viewMode']) {
    const decoratedStory = withSitePageStyles(() => <p>Story</p>, { viewMode } as StoryContext);

    render(<>{decoratedStory}</>);

    return screen.getByText('Story');
}

describe('withSitePageStyles', () => {
    it('puts a story on a docs page on the page background', () => {
        const story = renderStory('docs');

        expect(story.parentElement).toHaveClass(css['site-page-styles']);
    });

    it('leaves a story on its own canvas as it is, on the page body', () => {
        const story = renderStory('story');

        expect(story.parentElement).not.toHaveClass(css['site-page-styles']);
    });
});
