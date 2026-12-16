import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { Badge } from './Badge';

const meta = {
    title: 'Atoms/Badge',
    component: Badge,
    args: {
        children: 'Badge',
    },
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Contexts: Story = {
    render: () => (
        <ExampleGroup>
            <LabeledExample label="price">
                <Badge>€99 / day</Badge>
            </LabeledExample>
            <LabeledExample label="category">
                <Badge>Featured</Badge>
            </LabeledExample>
            <LabeledExample label="step">
                <Badge>Step 1 of 2</Badge>
            </LabeledExample>
        </ExampleGroup>
    ),
};
