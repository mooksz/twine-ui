import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { withReducedMotion } from '@/.storybook/decorators/with-reduced-motion';
import { Column } from '../grid/column/Column';
import { Row } from '../grid/row/Row';
import { Surface } from '../surface/Surface';
import { Text } from '../text/Text';
import { Skeleton } from './Skeleton';

const meta = {
    title: 'Atoms/Skeleton',
    component: Skeleton,
    args: {
        shape: 'text',
    },
} satisfies Meta<typeof Skeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Shapes: Story = {
    render: () => (
        <>
            <ExampleGroup title="text" layout="full-width">
                <Skeleton />
            </ExampleGroup>
            <ExampleGroup title="rectangle, 10rem high" layout="full-width">
                <Skeleton shape="rectangle" height="10rem" />
            </ExampleGroup>
            <ExampleGroup title="circle, 4rem wide">
                <Skeleton shape="circle" width="4rem" />
            </ExampleGroup>
        </>
    ),
};

export const TextLines: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Inside a Text, every text line takes exactly one line of that Text, so three of them are as high as
                three lines of the real text. A width makes the last line shorter.
            </StoryExplanation>
            <ExampleGroup title="size lg" layout="full-width">
                <Text size="lg">
                    <Skeleton />
                    <Skeleton />
                    <Skeleton width="60%" />
                </Text>
            </ExampleGroup>
            <ExampleGroup title="size md" layout="full-width">
                <Text size="md">
                    <Skeleton />
                    <Skeleton />
                    <Skeleton width="60%" />
                </Text>
            </ExampleGroup>
            <ExampleGroup title="size sm" layout="full-width">
                <Text size="sm">
                    <Skeleton />
                    <Skeleton />
                    <Skeleton width="60%" />
                </Text>
            </ExampleGroup>
        </>
    ),
};

const CARDS = ['Card 1', 'Card 2', 'Card 3'];

export const CardLoader: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Three cards that are still loading, each with an image, an avatar next to a title, and text lines. A
                screen reader skips every Skeleton; the section around the cards has aria-busy, which says it is
                loading. Pick Tablet or larger in the toolbar&apos;s viewport menu to see the cards side by side; on a
                Phone they stack.
            </StoryExplanation>
            <Row render={<section aria-label="Articles" aria-busy="true" />}>
                {CARDS.map(card => (
                    <Column key={card} spanTablet={6} spanLaptop={4}>
                        <Surface>
                            <Row align="center">
                                <Column>
                                    <Skeleton shape="rectangle" height="10rem" />
                                </Column>
                                <Column span={3}>
                                    <Skeleton shape="circle" width="3rem" />
                                </Column>
                                <Column span={9}>
                                    <Text size="lg">
                                        <Skeleton width="80%" />
                                    </Text>
                                </Column>
                                <Column>
                                    <Text>
                                        <Skeleton />
                                        <Skeleton />
                                        <Skeleton width="60%" />
                                    </Text>
                                </Column>
                            </Row>
                        </Surface>
                    </Column>
                ))}
            </Row>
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
                What a visitor who prefers reduced motion gets: the shapes stand still. This story always shows it,
                whatever your own setting is.
            </StoryExplanation>
            <Text>
                <Skeleton />
                <Skeleton width="60%" />
            </Text>
        </>
    ),
};
