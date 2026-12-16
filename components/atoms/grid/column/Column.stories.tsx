import type { Meta, StoryObj } from '@storybook/nextjs';
import { ColumnBox } from '@/.storybook/components/column-box/ColumnBox';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Row } from '../row/Row';
import { Column } from './Column';

const meta = {
    title: 'Atoms/Column',
    component: Column,
    args: {
        span: 12,
        spanTablet: 6,
        spanLaptop: 4,
        children: <ColumnBox>span 12 · tablet 6 · laptop 4</ColumnBox>,
    },
    argTypes: {
        children: { control: false },
        render: { control: false },
    },
} satisfies Meta<typeof Column>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
    decorators: [
        Story => (
            <Row>
                <Story />
            </Row>
        ),
    ],
};

const SPANS_THAT_DIVIDE_12 = [12, 6, 4, 3, 2, 1] as const;

export const Spans: Story = {
    render: () => (
        <>
            {SPANS_THAT_DIVIDE_12.map(span => (
                <ExampleGroup key={span} title={`span ${span}`} layout="full-width">
                    <Row>
                        {Array.from({ length: 12 / span }, (_, index) => (
                            <Column key={index} span={span}>
                                <ColumnBox>{span}</ColumnBox>
                            </Column>
                        ))}
                    </Row>
                </ExampleGroup>
            ))}
        </>
    ),
};

export const AutoSpan: Story = {
    render: () => (
        <>
            <ExampleGroup title="auto, pushed apart by the Row's justify between" layout="full-width">
                <Row justify="between">
                    <Column span="auto">
                        <ColumnBox>auto</ColumnBox>
                    </Column>
                    <Column span="auto">
                        <ColumnBox>auto, a little wider</ColumnBox>
                    </Column>
                </Row>
            </ExampleGroup>
            <ExampleGroup title="span 12, auto from tablet" layout="full-width">
                <Row justifyTablet="between">
                    <Column spanTablet="auto">
                        <ColumnBox>span 12 · tablet auto</ColumnBox>
                    </Column>
                    <Column spanTablet="auto">
                        <ColumnBox>span 12 · tablet auto</ColumnBox>
                    </Column>
                </Row>
            </ExampleGroup>
        </>
    ),
};

const CARDS = ['Card 1', 'Card 2', 'Card 3'];

export const Responsive: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Three cards. Test it with the viewport menu in the toolbar (the one that lists Phone, Phablet, Tablet,
                Laptop and Desktop): Phone and Phablet show one card per row, Tablet two, Laptop and Desktop three.
            </StoryExplanation>
            <Row>
                {CARDS.map(card => (
                    <Column key={card} spanTablet={6} spanLaptop={4}>
                        <ColumnBox>{card}</ColumnBox>
                    </Column>
                ))}
            </Row>
        </>
    ),
};

export const Offsets: Story = {
    render: () => (
        <>
            <ExampleGroup title="span 6, offset 3: centered" layout="full-width">
                <Row>
                    <Column span={6} offset={3}>
                        <ColumnBox>span 6 · offset 3</ColumnBox>
                    </Column>
                </Row>
            </ExampleGroup>
            <ExampleGroup title="span 4, offset 8: at the end" layout="full-width">
                <Row>
                    <Column span={4} offset={8}>
                        <ColumnBox>span 4 · offset 8</ColumnBox>
                    </Column>
                </Row>
            </ExampleGroup>
            <ExampleGroup title="offset 2 from tablet, 0 from laptop" layout="full-width">
                <Row>
                    <Column span={8} offsetTablet={2} offsetLaptop={0}>
                        <ColumnBox>span 8 · tablet offset 2 · laptop offset 0</ColumnBox>
                    </Column>
                </Row>
            </ExampleGroup>
        </>
    ),
};

export const Nested: Story = {
    render: () => (
        <Row>
            <Column span={8}>
                <ColumnBox>
                    span 8 · its own Row of 12
                    <Row>
                        <Column span={6}>
                            <ColumnBox>span 6 of the 8</ColumnBox>
                        </Column>
                        <Column span={6}>
                            <ColumnBox>span 6 of the 8</ColumnBox>
                        </Column>
                    </Row>
                </ColumnBox>
            </Column>
            <Column span={4}>
                <ColumnBox>span 4</ColumnBox>
            </Column>
        </Row>
    ),
};
