import type { Meta, StoryObj } from '@storybook/nextjs';
import { ColumnBox } from '@/.storybook/components/column-box/ColumnBox';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Column } from '../column/Column';
import { Row } from '../row/Row';
import { Container } from './Container';

const CARDS = ['Card 1', 'Card 2', 'Card 3'];

const meta = {
    title: 'Atoms/Container',
    component: Container,
    // Full width, so the container's own maximum width and side padding show.
    parameters: {
        layout: 'fullscreen',
    },
    args: {
        children: <ColumnBox>Page content</ColumnBox>,
    },
    argTypes: {
        children: { control: false },
        render: { control: false },
    },
} satisfies Meta<typeof Container>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const WithGrid: Story = {
    render: () => (
        <Container>
            <StoryExplanation>
                Content at most 1120px wide, centered, with 16px side padding on every layout. Test it with the viewport
                menu in the toolbar (the one that lists Phone, Phablet, Tablet, Laptop and Desktop): on Phone the
                content runs edge to edge with 16px padding; wider than 1120px it stops growing and centers.
            </StoryExplanation>
            <Row>
                {CARDS.map(card => (
                    <Column key={card} spanTablet={6} spanLaptop={4}>
                        <ColumnBox>{card}</ColumnBox>
                    </Column>
                ))}
            </Row>
        </Container>
    ),
};
