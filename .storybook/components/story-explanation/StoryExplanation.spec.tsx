import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StoryExplanation } from './StoryExplanation';
import css from './StoryExplanation.module.scss';

describe('StoryExplanation', () => {
    it('shows the explanation as a paragraph above the story', () => {
        render(<StoryExplanation>Test it with the viewport menu.</StoryExplanation>);

        const explanation = screen.getByText('Test it with the viewport menu.');

        expect(explanation.tagName).toBe('P');
        expect(explanation).toHaveClass(css['story-explanation']);
    });
});
