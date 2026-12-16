import type { Meta, StoryObj } from '@storybook/nextjs';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Steps } from './Steps';

const meta = {
    title: 'Molecules/Steps',
    component: Steps,
    args: {
        steps: [
            { title: 'Create an account', text: 'Sign up with your e-mail address in under a minute.' },
            { title: 'Choose a plan', text: 'Compare the plans and pick the one that fits your needs.' },
            { title: 'Set up your profile', text: 'Add a name and a photo so others recognise you.' },
            { title: 'Invite your team', text: 'Send an invitation to everyone you work with.' },
            { title: 'Get started', text: 'Create your first project and share it with the team.' },
        ],
    },
} satisfies Meta<typeof Steps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const FiveSteps: Story = {
    render: args => (
        <>
            <StoryExplanation>
                Five steps, each numbered by its position. A step is at least 12rem wide, and the steps wrap to a new
                row when the next one does not fit. Test it with the viewport menu in the toolbar (the one that lists
                Phone, Phablet, Tablet, Laptop and Desktop): Phone shows one step per row, Phablet two, Tablet three (3
                + 2), Laptop four (4 + 1) and Desktop all five side by side.
            </StoryExplanation>
            <Steps {...args} />
        </>
    ),
};
