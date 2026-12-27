import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { PSEUDO_STATE_PARAMETERS } from '@/.storybook/consts/pseudo-state-parameters';
import { RadioMarker } from './RadioMarker';

const meta = {
    title: 'Internals/RadioMarker',
    component: RadioMarker,
} satisfies Meta<typeof RadioMarker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const States: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => (
        <>
            <StoryExplanation>
                The marker gets its state as data attributes from the Base UI radio that renders it. Here they&apos;re
                set by hand.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="unchecked">
                    <RadioMarker />
                </LabeledExample>
                <LabeledExample label="checked">
                    <RadioMarker data-checked />
                </LabeledExample>
                <LabeledExample label="disabled">
                    <RadioMarker data-disabled />
                </LabeledExample>
                <LabeledExample label="disabled checked">
                    <RadioMarker data-disabled data-checked />
                </LabeledExample>
                <LabeledExample label="read-only">
                    <RadioMarker data-readonly />
                </LabeledExample>
                <LabeledExample label="read-only checked">
                    <RadioMarker data-readonly data-checked />
                </LabeledExample>
                <LabeledExample label="hover">
                    <RadioMarker data-state="hover" />
                </LabeledExample>
                <LabeledExample label="focus">
                    <RadioMarker data-state="focus" />
                </LabeledExample>
                <LabeledExample label="invalid">
                    <RadioMarker data-invalid />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};
