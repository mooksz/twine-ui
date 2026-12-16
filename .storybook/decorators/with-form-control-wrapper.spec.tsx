import { render, screen } from '@testing-library/react';
import type { StoryContext } from '@storybook/nextjs';
import { describe, expect, it } from 'vitest';
import css from '../components/form-control-wrapper/FormControlWrapper.module.scss';
import { withFormControlWrapper } from './with-form-control-wrapper';

describe('withFormControlWrapper', () => {
    it('renders the story as wide as a form control', () => {
        const decoratedStory = withFormControlWrapper(() => <p>Story</p>, {} as StoryContext);

        render(<>{decoratedStory}</>);

        const story = screen.getByText('Story');

        expect(story.parentElement).toHaveClass(css['form-control-wrapper']);
    });
});
