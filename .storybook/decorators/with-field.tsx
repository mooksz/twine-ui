import { Field } from '@base-ui/react/field';
import type { Decorator } from '@storybook/nextjs';

/** Renders a story inside a field, for a control that takes its state from the field around it. */
export const withField: Decorator = Story => (
    <Field.Root data-story-helper="unwrap">
        <Story />
    </Field.Root>
);
