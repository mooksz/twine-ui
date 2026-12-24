import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { InvalidField } from '@/.storybook/components/invalid-field/InvalidField';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { withFormControlWrapper } from '@/.storybook/decorators/with-form-control-wrapper';
import { FormField } from '../form-field/FormField';
import { NumberInput } from './NumberInput';

const meta = {
    title: 'Atoms/NumberInput',
    component: NumberInput,
    args: {
        'aria-label': 'Quantity',
        defaultValue: 4,
        min: 1,
        max: 10,
    },
} satisfies Meta<typeof NumberInput>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
    decorators: [withFormControlWrapper],
};

export const States: Story = {
    parameters: {
        pseudo: {
            hover: '[data-state="hover"] button:last-child',
            focusVisible: '[data-state="focus"] input',
        },
    },
    render: () => (
        <ExampleGroup>
            <LabeledExample label="default" formControl>
                <NumberInput aria-label="Quantity" defaultValue={4} />
            </LabeledExample>
            <LabeledExample label="hover (+)" formControl>
                <NumberInput aria-label="Quantity" defaultValue={4} data-state="hover" />
            </LabeledExample>
            <LabeledExample label="focus" formControl>
                <NumberInput aria-label="Quantity" defaultValue={4} data-state="focus" />
            </LabeledExample>
            <LabeledExample label="disabled" formControl>
                <NumberInput aria-label="Quantity" defaultValue={4} disabled />
            </LabeledExample>
            <LabeledExample label="read-only" formControl>
                <NumberInput aria-label="Quantity" defaultValue={4} readOnly />
            </LabeledExample>
            <LabeledExample label="invalid" formControl>
                <InvalidField>
                    <NumberInput aria-label="Quantity" defaultValue={0} />
                </InvalidField>
            </LabeledExample>
        </ExampleGroup>
    ),
};

export const MinAndMax: Story = {
    render: () => (
        <>
            <StoryExplanation>
                The value stays between min and max. At min the − button is disabled, at max the + button: try the
                buttons and the arrow keys.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="at min (1)" formControl>
                    <NumberInput aria-label="Quantity" defaultValue={1} min={1} max={10} />
                </LabeledExample>
                <LabeledExample label="at max (10)" formControl>
                    <NumberInput aria-label="Quantity" defaultValue={10} min={1} max={10} />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};

export const InFormField: Story = {
    decorators: [withFormControlWrapper],
    render: () => (
        <FormField
            label="Quantity"
            description="How many you need."
            control={<NumberInput required defaultValue={2} min={1} max={10} />}
        />
    ),
};
