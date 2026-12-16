import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { PSEUDO_STATE_PARAMETERS } from '@/.storybook/consts/pseudo-state-parameters';
import { ClearButton } from './ClearButton';

const meta = {
    title: 'Internals/ClearButton',
    component: ClearButton,
} satisfies Meta<typeof ClearButton>;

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
                <ClearButton />
            </LabeledExample>
            <LabeledExample label="hover">
                <ClearButton data-state="hover" />
            </LabeledExample>
            <LabeledExample label="focus">
                <ClearButton data-state="focus" />
            </LabeledExample>
        </ExampleGroup>
    ),
};

export const CustomLabel: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Its name comes from the dictionary. An aria-label of its own replaces it, for a field where a more
                specific name helps, like &quot;Clear the date&quot;.
            </StoryExplanation>
            <ClearButton aria-label="Clear the date" />
        </>
    ),
};
