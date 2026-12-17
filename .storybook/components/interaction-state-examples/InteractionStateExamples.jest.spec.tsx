// Generated from InteractionStateExamples.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { INTERACTION_STATES } from '../../consts/interaction-states';
import { InteractionStateExamples } from './InteractionStateExamples';

describe('InteractionStateExamples', () => {
    it('renders an example per interaction state, captioned with that state', () => {
        render(
            <InteractionStateExamples
                renderExample={state => (
                    <button type="button" data-state={state}>
                        Save
                    </button>
                )}
            />,
        );

        const examples = screen.getAllByRole('figure');

        expect(examples).toHaveLength(INTERACTION_STATES.length);
        INTERACTION_STATES.forEach((state, index) => {
            const example = within(examples[index]);
            const button = example.getByRole('button', { name: 'Save' });
            const caption = example.getByText(state);

            expect(button).toHaveAttribute('data-state', state);
            expect(caption.tagName).toBe('FIGCAPTION');
        });
    });
});
