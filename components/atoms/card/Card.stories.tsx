import type { Meta, StoryObj } from '@storybook/nextjs';
import type { Route } from 'next';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Column } from '@/components/atoms/grid/column/Column';
import { Row } from '@/components/atoms/grid/row/Row';
import { List } from '@/components/atoms/list/List';
import { ListItem } from '@/components/atoms/list/list-item/ListItem';
import { Card } from './Card';

const meta = {
    title: 'Atoms/Card',
    component: Card,
    args: {
        title: 'Leather shoulder bag',
        headingLevel: 3,
        image: {
            src: 'https://images.pexels.com/photos/27204287/pexels-photo-27204287.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
            alt: 'A brown leather shoulder bag with an adjustable strap',
        },
        description: 'Full-grain leather that only gets better with age.',
        badge: '€120',
        href: '/products/leather-shoulder-bag' as Route,
        actionLabel: 'View the shoulder bag',
        children: (
            <List marker="check">
                <ListItem>Free delivery</ListItem>
                <ListItem>Returns within thirty days</ListItem>
                <ListItem>Two-year warranty</ListItem>
            </List>
        ),
    },
    argTypes: {
        children: { control: false },
        actionIcon: { control: false },
        render: { control: false },
    },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

const inAColumn: Story['decorators'] = [
    CardStory => (
        <Row>
            <Column spanTablet={6} spanLaptop={4}>
                <CardStory />
            </Column>
        </Row>
    ),
];

export const Default: Story = {
    tags: ['!dev'],
    decorators: inAColumn,
};

export const Full: Story = {
    decorators: inAColumn,
};

export const WithoutImageOrAction: Story = {
    decorators: inAColumn,
    args: {
        image: undefined,
        href: undefined,
        actionLabel: undefined,
    },
};

export const ImageShapes: Story = {
    render: () => (
        <Row>
            {(['square', 'landscape', 'portrait'] as const).map(shape => (
                <Column key={shape} spanTablet={6} spanLaptop={4}>
                    <LabeledExample label={shape}>
                        <Card
                            title="Leather shoulder bag"
                            headingLevel={3}
                            image={{ ...meta.args.image, shape }}
                            description="Full-grain leather that only gets better with age."
                        />
                    </LabeledExample>
                </Column>
            ))}
        </Row>
    ),
};

export const RowOfCards: Story = {
    render: () => (
        <>
            <StoryExplanation>
                The cards have different text lengths, but their buttons line up at the bottom of the row. Pick Tablet
                or larger in the toolbar&apos;s viewport menu to see the cards side by side; on a Phone they stack.
            </StoryExplanation>
            <Row>
                <Column spanTablet={6} spanLaptop={4}>
                    <Card
                        title="Canvas tote bag"
                        headingLevel={3}
                        image={{
                            src: 'https://images.pexels.com/photos/1214212/pexels-photo-1214212.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
                            alt: 'A black canvas tote bag hanging on a wooden coat rack',
                        }}
                        description="Light and roomy."
                        badge="€35"
                        href={'/products/canvas-tote-bag' as Route}
                        actionLabel="View the tote bag"
                    >
                        <List marker="check">
                            <ListItem>Free delivery</ListItem>
                        </List>
                    </Card>
                </Column>
                <Column spanTablet={6} spanLaptop={4}>
                    <Card
                        title="Leather shoulder bag"
                        headingLevel={3}
                        image={{
                            src: 'https://images.pexels.com/photos/27204287/pexels-photo-27204287.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
                            alt: 'A brown leather shoulder bag with an adjustable strap',
                        }}
                        description="Full-grain leather that only gets better with age."
                        badge="€120"
                        href={'/products/leather-shoulder-bag' as Route}
                        actionLabel="View the shoulder bag"
                    >
                        <List marker="check">
                            <ListItem>Free delivery</ListItem>
                            <ListItem>Returns within thirty days</ListItem>
                            <ListItem>Two-year warranty</ListItem>
                        </List>
                    </Card>
                </Column>
                <Column spanTablet={6} spanLaptop={4}>
                    <Card
                        title="Leather weekender"
                        headingLevel={3}
                        image={{
                            src: 'https://images.pexels.com/photos/27174570/pexels-photo-27174570.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
                            alt: 'A white leather weekender bag with gold zips and a shoulder strap',
                        }}
                        description="Fits everything for a long weekend away, with a padded sleeve for a laptop and a separate pocket for shoes."
                        badge="€245"
                        href={'/products/leather-weekender' as Route}
                        actionLabel="View the weekender"
                    >
                        <List marker="check">
                            <ListItem>Free delivery</ListItem>
                            <ListItem>Returns within thirty days</ListItem>
                            <ListItem>Two-year warranty</ListItem>
                            <ListItem>Free monogram</ListItem>
                        </List>
                    </Card>
                </Column>
            </Row>
        </>
    ),
};
