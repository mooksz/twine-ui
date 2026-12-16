import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { ForcedStateWrapper } from '@/.storybook/components/forced-state-wrapper/ForcedStateWrapper';
import { FormControlWrapper } from '@/.storybook/components/form-control-wrapper/FormControlWrapper';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { withFormControlWrapper } from '@/.storybook/decorators/with-form-control-wrapper';
import { RadioGroup } from './RadioGroup';

const OPTIONS = [
    { value: 'standard', label: 'Standard' },
    { value: 'express', label: 'Express' },
];

const OPTIONS_WITH_A_DISABLED_OPTION = [
    ...OPTIONS,
    { value: 'pickup', label: 'Pick up in store (unavailable)', disabled: true },
];

const meta = {
    title: 'Atoms/RadioGroup',
    component: RadioGroup,
    args: {
        legend: 'Delivery',
        required: true,
        description: 'Choose how we send your order.',
        options: OPTIONS,
        defaultValue: 'express',
    },
    argTypes: {
        options: { control: false },
    },
} satisfies Meta<typeof RadioGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
    decorators: [withFormControlWrapper],
};

export const States: Story = {
    parameters: {
        pseudo: {
            hover: '[data-state="hover"] [role="radio"][tabindex="0"]',
            focusVisible: '[data-state="focus"] [role="radio"][tabindex="0"]',
        },
    },
    args: {
        defaultValue: undefined,
    },
    render: args => (
        <ExampleGroup>
            <LabeledExample label="default" formControl>
                <RadioGroup {...args} />
            </LabeledExample>
            <LabeledExample label="selected" formControl>
                <RadioGroup {...args} defaultValue="express" />
            </LabeledExample>
            <LabeledExample label="hover" formControl>
                <ForcedStateWrapper state="hover">
                    <RadioGroup {...args} />
                </ForcedStateWrapper>
            </LabeledExample>
            <LabeledExample label="focus" formControl>
                <ForcedStateWrapper state="focus">
                    <RadioGroup {...args} />
                </ForcedStateWrapper>
            </LabeledExample>
            <LabeledExample label="disabled group" formControl>
                <RadioGroup {...args} description="This can't be changed right now." defaultValue="express" disabled />
            </LabeledExample>
            <LabeledExample label="disabled option" formControl>
                <RadioGroup {...args} options={OPTIONS_WITH_A_DISABLED_OPTION} />
            </LabeledExample>
            <LabeledExample label="read-only group" formControl>
                <RadioGroup {...args} defaultValue="express" readOnly />
            </LabeledExample>
            <LabeledExample label="invalid" formControl>
                <RadioGroup {...args} error="Choose a delivery option." />
            </LabeledExample>
        </ExampleGroup>
    ),
};

export const Horizontal: Story = {
    args: {
        orientation: 'horizontal',
    },
};

export const Optional: Story = {
    render: args => (
        <>
            <StoryExplanation>
                Without required, the legend ends with the optional marker. With it, the browser also blocks a submit
                with no option chosen and marks the group invalid; the app&apos;s own validation gives the message.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="required" formControl>
                    <RadioGroup {...args} />
                </LabeledExample>
                <LabeledExample label="optional" formControl>
                    <RadioGroup {...args} required={false} />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};

export const LongLabel: Story = {
    render: args => (
        <>
            <StoryExplanation>
                A label longer than one line wraps under itself, and its radio stays centered on the first line.
            </StoryExplanation>
            <FormControlWrapper>
                <RadioGroup {...args} />
            </FormControlWrapper>
        </>
    ),
    args: {
        legend: 'Delivery',
        description: undefined,
        options: [
            { value: 'standard', label: 'Standard' },
            {
                value: 'pickup',
                label: 'Pick up in store: we email you as soon as your order is ready, and keep it for seven days.',
            },
        ],
        defaultValue: 'standard',
    },
};
