import type { Meta, StoryObj } from '@storybook/nextjs';
import { FormControlWrapper } from '@/.storybook/components/form-control-wrapper/FormControlWrapper';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { withFormControlWrapper } from '@/.storybook/decorators/with-form-control-wrapper';
import { ErrorMessage } from './ErrorMessage';

const meta = {
    title: 'Atoms/ErrorMessage',
    component: ErrorMessage,
    args: {
        children: 'Enter a valid email address.',
    },
} satisfies Meta<typeof ErrorMessage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
    decorators: [withFormControlWrapper],
};

export const LongMessage: Story = {
    render: args => (
        <>
            <StoryExplanation>
                A message longer than one line wraps, and the icon stays centered on the first line.
            </StoryExplanation>
            <FormControlWrapper>
                <ErrorMessage {...args} />
            </FormControlWrapper>
        </>
    ),
    args: {
        children: 'This email address is already in use. Log in or choose a different email address.',
    },
};
