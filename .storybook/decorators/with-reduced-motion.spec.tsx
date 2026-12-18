import { render, screen } from '@testing-library/react';
import type { StoryContext } from '@storybook/nextjs';
import { describe, expect, it } from 'vitest';
import { withReducedMotion } from './with-reduced-motion';

describe('withReducedMotion', () => {
    it('renders the story', () => {
        const decoratedStory = withReducedMotion(() => <p>Story</p>, {} as StoryContext);

        render(<>{decoratedStory}</>);

        const story = screen.getByText('Story');

        expect(story).toBeInTheDocument();
    });
});
