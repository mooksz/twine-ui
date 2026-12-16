import type { Meta, StoryObj } from '@storybook/nextjs';
import { Field } from '@base-ui/react/field';
import { withFormControlWrapper } from '@/.storybook/decorators/with-form-control-wrapper';
import { FormFieldErrors } from './FormFieldErrors';

const meta = {
    title: 'Internals/FormFieldErrors',
    component: FormFieldErrors,
    args: {
        error: 'Enter a valid email address.',
    },
    decorators: [
        Story => (
            <Field.Root invalid>
                <Story />
            </Field.Root>
        ),
        withFormControlWrapper,
    ],
} satisfies Meta<typeof FormFieldErrors>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const SeveralMessages: Story = {
    args: {
        error: ['Use your work email address.', 'This email address is already in use.'],
    },
};
