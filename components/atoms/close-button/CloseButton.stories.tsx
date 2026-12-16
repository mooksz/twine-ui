import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { PSEUDO_STATE_PARAMETERS } from '@/.storybook/consts/pseudo-state-parameters';
import { CloseButton } from './CloseButton';

const meta = {
    title: 'Internals/CloseButton',
    component: CloseButton,
} satisfies Meta<typeof CloseButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const States: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => (
        <ExampleGroup>
            <LabeledExample label="default">
                <CloseButton />
            </LabeledExample>
            <LabeledExample label="hover">
                <CloseButton data-state="hover" />
            </LabeledExample>
            <LabeledExample label="focus">
                <CloseButton data-state="focus" />
            </LabeledExample>
        </ExampleGroup>
    ),
};

export const CustomLabel: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Its name comes from the dictionary. An aria-label of its own replaces it, for a place where a more
                specific name helps, like &quot;Close the menu&quot;.
            </StoryExplanation>
            <CloseButton aria-label="Close the menu" />
        </>
    ),
};
