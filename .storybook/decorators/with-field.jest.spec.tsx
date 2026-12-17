// Generated from with-field.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { Field } from '@base-ui/react/field';
import { render, screen } from '@testing-library/react';
import type { StoryContext } from '@storybook/nextjs';
import { describe, expect, it } from '@jest/globals';
import { withField } from './with-field';

describe('withField', () => {
    it('renders the story inside a field', () => {
        const decoratedStory = withField(
            () => (
                <>
                    <Field.Label>Name</Field.Label>
                    <Field.Control />
                </>
            ),
            {} as StoryContext,
        );

        render(<>{decoratedStory}</>);

        const control = screen.getByRole('textbox', { name: 'Name' });

        expect(control).toBeInTheDocument();
    });
});
