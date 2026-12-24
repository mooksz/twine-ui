import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { withReducedMotion } from '@/.storybook/decorators/with-reduced-motion';
import { Heading } from '../heading/Heading';
import { Text } from '../text/Text';
import { Spinner } from './Spinner';

const SIZES = ['font-size', 'md', 'lg'] as const;

const meta = {
    title: 'Internals/Spinner',
    component: Spinner,
    args: {
        size: 'font-size',
    },
} satisfies Meta<typeof Spinner>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Sizes: Story = {
    render: () => (
        <>
            <StoryExplanation>
                font-size is as big as the text around it, e.g. in a Button. md is 24px, e.g. in a Table. lg is 64px,
                for a full page. A className with its own width and height sets any other size.
            </StoryExplanation>
            <ExampleGroup>
                {SIZES.map(size => (
                    <LabeledExample key={size} label={size}>
                        <Spinner size={size} />
                    </LabeledExample>
                ))}
            </ExampleGroup>
        </>
    ),
};

export const FollowingTheText: Story = {
    render: () => (
        <>
            <StoryExplanation>
                With the size font-size, the spinner takes its size from the text it is in. Its color always comes from
                there.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="in a heading">
                    <Heading level={1}>
                        <Spinner /> Loading
                    </Heading>
                </LabeledExample>
                <LabeledExample label="in a text">
                    <Text>
                        <Spinner /> Loading
                    </Text>
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};

export const WithReducedMotion: Story = {
    decorators: [withReducedMotion],
    parameters: {
        docs: { story: { inline: false, iframeHeight: 220 } },
    },
    render: () => (
        <>
            <StoryExplanation>
                What a visitor who prefers reduced motion gets: the spinner turns three times slower. This story always
                shows it, whatever your own setting is.
            </StoryExplanation>
            <ExampleGroup>
                {SIZES.map(size => (
                    <LabeledExample key={size} label={size}>
                        <Spinner size={size} />
                    </LabeledExample>
                ))}
            </ExampleGroup>
        </>
    ),
};
