import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { PSEUDO_STATE_PARAMETERS } from '@/.storybook/consts/pseudo-state-parameters';
import { CheckboxMarker } from './CheckboxMarker';

const meta = {
    title: 'Internals/CheckboxMarker',
    component: CheckboxMarker,
} satisfies Meta<typeof CheckboxMarker>;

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
                The marker gets its state as data attributes from the Base UI part that renders it (a checkbox, a
                multi-select&apos;s option). Here they&apos;re set by hand.
            </StoryExplanation>
            <ExampleGroup title="md">
                <LabeledExample label="unchecked">
                    <CheckboxMarker />
                </LabeledExample>
                <LabeledExample label="checked">
                    <CheckboxMarker data-checked />
                </LabeledExample>
                <LabeledExample label="indeterminate">
                    <CheckboxMarker data-indeterminate />
                </LabeledExample>
                <LabeledExample label="disabled">
                    <CheckboxMarker data-disabled />
                </LabeledExample>
                <LabeledExample label="disabled checked">
                    <CheckboxMarker data-disabled data-checked />
                </LabeledExample>
                <LabeledExample label="disabled indeterminate">
                    <CheckboxMarker data-disabled data-indeterminate />
                </LabeledExample>
                <LabeledExample label="read-only">
                    <CheckboxMarker data-readonly />
                </LabeledExample>
                <LabeledExample label="read-only checked">
                    <CheckboxMarker data-readonly data-checked />
                </LabeledExample>
                <LabeledExample label="read-only indeterminate">
                    <CheckboxMarker data-readonly data-indeterminate />
                </LabeledExample>
                <LabeledExample label="hover">
                    <CheckboxMarker data-state="hover" />
                </LabeledExample>
                <LabeledExample label="focus">
                    <CheckboxMarker data-state="focus" />
                </LabeledExample>
                <LabeledExample label="invalid">
                    <CheckboxMarker data-invalid />
                </LabeledExample>
            </ExampleGroup>
            <ExampleGroup title="sm">
                <LabeledExample label="unchecked">
                    <CheckboxMarker size="sm" />
                </LabeledExample>
                <LabeledExample label="checked">
                    <CheckboxMarker size="sm" data-checked />
                </LabeledExample>
                <LabeledExample label="indeterminate">
                    <CheckboxMarker size="sm" data-indeterminate />
                </LabeledExample>
                <LabeledExample label="disabled">
                    <CheckboxMarker size="sm" data-disabled />
                </LabeledExample>
                <LabeledExample label="disabled checked">
                    <CheckboxMarker size="sm" data-disabled data-checked />
                </LabeledExample>
                <LabeledExample label="disabled indeterminate">
                    <CheckboxMarker size="sm" data-disabled data-indeterminate />
                </LabeledExample>
                <LabeledExample label="read-only">
                    <CheckboxMarker size="sm" data-readonly />
                </LabeledExample>
                <LabeledExample label="read-only checked">
                    <CheckboxMarker size="sm" data-readonly data-checked />
                </LabeledExample>
                <LabeledExample label="read-only indeterminate">
                    <CheckboxMarker size="sm" data-readonly data-indeterminate />
                </LabeledExample>
                <LabeledExample label="hover">
                    <CheckboxMarker size="sm" data-state="hover" />
                </LabeledExample>
                <LabeledExample label="focus">
                    <CheckboxMarker size="sm" data-state="focus" />
                </LabeledExample>
                <LabeledExample label="invalid">
                    <CheckboxMarker size="sm" data-invalid />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};
