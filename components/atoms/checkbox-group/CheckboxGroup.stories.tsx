import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { ForcedStateWrapper } from '@/.storybook/components/forced-state-wrapper/ForcedStateWrapper';
import { FormControlWrapper } from '@/.storybook/components/form-control-wrapper/FormControlWrapper';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { withFormControlWrapper } from '@/.storybook/decorators/with-form-control-wrapper';
import { CheckboxGroup } from './CheckboxGroup';

const OPTIONS = [
    { value: 'gift-wrap', label: 'Gift wrap' },
    { value: 'card', label: 'Greeting card' },
    { value: 'express', label: 'Express delivery' },
];

const OPTIONS_WITH_A_DISABLED_OPTION = [
    ...OPTIONS,
    { value: 'engraving', label: 'Engraving (unavailable)', disabled: true },
];

const meta = {
    title: 'Atoms/CheckboxGroup',
    component: CheckboxGroup,
    args: {
        legend: 'Extras',
        description: 'Pick as many as you like.',
        options: OPTIONS,
        defaultValue: ['gift-wrap'],
    },
    argTypes: {
        options: { control: false },
    },
} satisfies Meta<typeof CheckboxGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
    decorators: [withFormControlWrapper],
};

export const States: Story = {
    parameters: {
        pseudo: {
            hover: '[data-state="hover"] :first-child > label > [role="checkbox"]',
            focusVisible: '[data-state="focus"] [role="checkbox"][aria-checked="true"]',
        },
    },
    render: args => (
        <ExampleGroup>
            <LabeledExample label="default" formControl>
                <CheckboxGroup {...args} />
            </LabeledExample>
            <LabeledExample label="hover" formControl>
                <ForcedStateWrapper state="hover">
                    <CheckboxGroup {...args} defaultValue={[]} />
                </ForcedStateWrapper>
            </LabeledExample>
            <LabeledExample label="focus" formControl>
                <ForcedStateWrapper state="focus">
                    <CheckboxGroup {...args} />
                </ForcedStateWrapper>
            </LabeledExample>
            <LabeledExample label="disabled group" formControl>
                <CheckboxGroup
                    {...args}
                    description="These can't be changed right now."
                    defaultValue={['gift-wrap', 'express']}
                    disabled
                />
            </LabeledExample>
            <LabeledExample label="disabled option" formControl>
                <CheckboxGroup {...args} options={OPTIONS_WITH_A_DISABLED_OPTION} />
            </LabeledExample>
            <LabeledExample label="read-only group" formControl>
                <CheckboxGroup {...args} defaultValue={['gift-wrap', 'express']} readOnly />
            </LabeledExample>
            <LabeledExample label="invalid" formControl>
                <CheckboxGroup {...args} defaultValue={[]} error="Pick at least one." />
            </LabeledExample>
        </ExampleGroup>
    ),
};

export const Horizontal: Story = {
    args: {
        orientation: 'horizontal',
    },
};

export const LongLabel: Story = {
    render: args => (
        <>
            <StoryExplanation>
                A label longer than one line wraps under itself, and its checkbox stays centered on the first line.
            </StoryExplanation>
            <FormControlWrapper>
                <CheckboxGroup {...args} />
            </FormControlWrapper>
        </>
    ),
    args: {
        legend: 'Agreements',
        description: undefined,
        options: [
            {
                value: 'terms',
                label: 'I have read the terms and conditions and the privacy policy, and I agree to both of them.',
            },
            { value: 'newsletter', label: 'Send me the newsletter' },
        ],
        defaultValue: [],
    },
};
