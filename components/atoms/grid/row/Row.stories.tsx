import type { Meta, StoryObj } from '@storybook/nextjs';
import { ColumnBox } from '@/.storybook/components/column-box/ColumnBox';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Column } from '../column/Column';
import { Row } from './Row';

const FOUR_CARDS = ['Card 1', 'Card 2', 'Card 3', 'Card 4'];

const THREE_CARDS = ['Card 1', 'Card 2', 'Card 3'];

const meta = {
    title: 'Atoms/Row',
    component: Row,
    args: {
        children: FOUR_CARDS.map(card => (
            <Column key={card} spanTablet={6} spanLaptop={3}>
                <ColumnBox>{card}</ColumnBox>
            </Column>
        )),
    },
    argTypes: {
        children: { control: false },
        render: { control: false },
    },
} satisfies Meta<typeof Row>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Wrapping: Story = {
    render: args => (
        <>
            <StoryExplanation>
                Four cards, with 1rem between columns and between wrapped lines. Test it with the viewport menu in the
                toolbar (the one that lists Phone, Phablet, Tablet, Laptop and Desktop): Phone and Phablet show one card
                per row, Tablet two, Laptop and Desktop four.
            </StoryExplanation>
            <Row {...args} />
        </>
    ),
};

export const List: Story = {
    render: () => (
        <>
            <StoryExplanation>
                A Row rendered as a list (render a ul) and its Columns as list items (render an li), so a screen reader
                announces a list of three cards. It looks the same as a Row of divs.
            </StoryExplanation>
            <Row render={<ul />}>
                {THREE_CARDS.map(card => (
                    <Column key={card} render={<li />} spanTablet={6} spanLaptop={4}>
                        <ColumnBox>{card}</ColumnBox>
                    </Column>
                ))}
            </Row>
        </>
    ),
};

export const Wrap: Story = {
    render: () => (
        <>
            <ExampleGroup title="wrap (default): span 8 + 6 + 6" layout="full-width">
                <Row>
                    <Column span={8}>
                        <ColumnBox>span 8</ColumnBox>
                    </Column>
                    <Column span={6}>
                        <ColumnBox>span 6</ColumnBox>
                    </Column>
                    <Column span={6}>
                        <ColumnBox>span 6</ColumnBox>
                    </Column>
                </Row>
            </ExampleGroup>
            <ExampleGroup title="wrap-reverse: the overflow goes above" layout="full-width">
                <Row wrap="wrap-reverse">
                    <Column span={8}>
                        <ColumnBox>span 8</ColumnBox>
                    </Column>
                    <Column span={6}>
                        <ColumnBox>span 6</ColumnBox>
                    </Column>
                    <Column span={6}>
                        <ColumnBox>span 6</ColumnBox>
                    </Column>
                </Row>
            </ExampleGroup>
            <ExampleGroup title="nowrap: span 4 × 4 on one line, sticking out" layout="full-width">
                <Row wrap="nowrap">
                    {[1, 2, 3, 4].map(column => (
                        <Column key={column} span={4}>
                            <ColumnBox>span 4</ColumnBox>
                        </Column>
                    ))}
                </Row>
            </ExampleGroup>
        </>
    ),
};

const NUMBERS = [1, 2, 3];

export const Reverse: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Columns 1, 2 and 3 sit in that order in the code. With reverse they show right to left: 3 2 1.
            </StoryExplanation>

            <ExampleGroup title="default: 1 2 3" layout="full-width">
                <Row>
                    {NUMBERS.map(number => (
                        <Column key={number} span={4}>
                            <ColumnBox>{number}</ColumnBox>
                        </Column>
                    ))}
                </Row>
            </ExampleGroup>
            <ExampleGroup title="reverse: 3 2 1" layout="full-width">
                <Row reverse>
                    {NUMBERS.map(number => (
                        <Column key={number} span={4}>
                            <ColumnBox>{number}</ColumnBox>
                        </Column>
                    ))}
                </Row>
            </ExampleGroup>
            <ExampleGroup title="reverseLaptop" layout="full-width">
                <StoryExplanation>
                    reverseLaptop only reverses from Laptop up. Test it with the viewport menu in the toolbar (the one
                    that lists Phone, Phablet, Tablet, Laptop and Desktop): Tablet shows 1, 2 and 3 stacked, Laptop
                    shows 3 2 1.
                </StoryExplanation>
                <Row reverseLaptop>
                    {NUMBERS.map(number => (
                        <Column key={number} spanLaptop={4}>
                            <ColumnBox>{number}</ColumnBox>
                        </Column>
                    ))}
                </Row>
            </ExampleGroup>
        </>
    ),
};

const JUSTIFIES = ['start', 'center', 'end', 'between', 'around', 'evenly'] as const;

export const Justify: Story = {
    render: () => (
        <>
            {JUSTIFIES.map(justify => (
                <ExampleGroup key={justify} title={`justify ${justify}`} layout="full-width">
                    <Row justify={justify}>
                        {THREE_CARDS.map(card => (
                            <Column key={card} span={3}>
                                <ColumnBox>{card}</ColumnBox>
                            </Column>
                        ))}
                    </Row>
                </ExampleGroup>
            ))}
        </>
    ),
};

const ALIGNS = ['stretch', 'start', 'center', 'end', 'baseline'] as const;

// How columns of different heights line up.
export const Align: Story = {
    render: () => (
        <>
            {ALIGNS.map(align => (
                <ExampleGroup key={align} title={`align ${align}`} layout="full-width">
                    <Row align={align}>
                        <Column span={4}>
                            <ColumnBox>Short</ColumnBox>
                        </Column>
                        <Column span={4}>
                            <ColumnBox>
                                A longer text that runs over several lines and makes the column taller.
                            </ColumnBox>
                        </Column>
                        <Column span={4}>
                            <ColumnBox>Short</ColumnBox>
                        </Column>
                    </Row>
                </ExampleGroup>
            ))}
        </>
    ),
};
