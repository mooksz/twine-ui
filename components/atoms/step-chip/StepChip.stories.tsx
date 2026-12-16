import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StepChip } from './StepChip';

const STEPS = [1, 2, 3, 4, 5];

const meta = {
    title: 'Atoms/StepChip',
    component: StepChip,
    args: {
        step: 1,
    },
} satisfies Meta<typeof StepChip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Steps: Story = {
    render: () => (
        <ExampleGroup>
            {STEPS.map(step => (
                <LabeledExample key={step} label={`step ${step}`}>
                    <StepChip step={step} />
                </LabeledExample>
            ))}
        </ExampleGroup>
    ),
};
