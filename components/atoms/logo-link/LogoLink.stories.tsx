import type { Meta, StoryObj } from '@storybook/nextjs';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { LogoLink } from './LogoLink';

const meta = {
    title: 'Atoms/LogoLink',
    component: LogoLink,
} satisfies Meta<typeof LogoLink>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const ToTheHomepage: Story = {
    render: () => (
        <>
            <StoryExplanation>
                The Logo as a link to the homepage: no underline and no hover. Tab to it to see the focus ring.
            </StoryExplanation>
            <LogoLink />
        </>
    ),
};
