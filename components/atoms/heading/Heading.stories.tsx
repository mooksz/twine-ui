import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { Heading } from './Heading';

const meta = {
    title: 'Atoms/Heading',
    component: Heading,
    args: {
        level: 1,
        children: 'Section title',
    },
} satisfies Meta<typeof Heading>;

export default meta;

type Story = StoryObj<typeof meta>;

const LEVELS = [1, 2, 3, 4, 5, 6] as const;

export const Default: Story = {
    tags: ['!dev'],
};

export const Levels: Story = {
    render: () => (
        <ExampleGroup layout="stacked">
            {LEVELS.map(level => (
                <LabeledExample key={level} label={`level ${level}`}>
                    <Heading level={level}>Section title</Heading>
                </LabeledExample>
            ))}
        </ExampleGroup>
    ),
};
