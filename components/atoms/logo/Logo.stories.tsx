import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Heading } from '../heading/Heading';
import { Text } from '../text/Text';
import { Logo } from './Logo';

const meta = {
    title: 'Atoms/Logo',
    component: Logo,
} satisfies Meta<typeof Logo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Sizes: Story = {
    render: () => (
        <>
            <StoryExplanation>
                The Logo sets its colour, font and weight, and takes its size from where it&apos;s placed.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="in small text">
                    <Text size="sm">
                        <Logo />
                    </Text>
                </LabeledExample>
                <LabeledExample label="in body text">
                    <Text>
                        <Logo />
                    </Text>
                </LabeledExample>
                <LabeledExample label="in a heading">
                    <Heading level={2}>
                        <Logo />
                    </Heading>
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};
