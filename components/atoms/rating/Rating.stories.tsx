import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Heading } from '@/components/atoms/heading/Heading';
import { Text } from '@/components/atoms/text/Text';
import { Rating } from './Rating';

const VALUES = [5, 4.5, 4, 3, 1];

const meta = {
    title: 'Atoms/Rating',
    component: Rating,
    args: {
        value: 4,
    },
} satisfies Meta<typeof Rating>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Values: Story = {
    render: () => (
        <>
            <StoryExplanation>
                A score fills its stars rounded to a whole star, so 4.5 shows five. Screen readers hear the exact score
                out of five instead of the stars.
            </StoryExplanation>
            <ExampleGroup>
                {VALUES.map(value => (
                    <LabeledExample key={value} label={String(value)}>
                        <Rating value={value} />
                    </LabeledExample>
                ))}
            </ExampleGroup>
        </>
    ),
};

export const Sizes: Story = {
    render: () => (
        <>
            <StoryExplanation>
                The stars are as tall as the text around them, so a Rating takes the size of where it sits.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="body small">
                    <Text size="sm" noMarginBottom>
                        <Rating value={4} />
                    </Text>
                </LabeledExample>
                <LabeledExample label="body">
                    <Text noMarginBottom>
                        <Rating value={4} />
                    </Text>
                </LabeledExample>
                <LabeledExample label="h3">
                    <Heading level={3} noMarginBottom>
                        <Rating value={4} />
                    </Heading>
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};
