import type { Meta, StoryObj } from '@storybook/nextjs';
import { ColumnBox } from '@/.storybook/components/column-box/ColumnBox';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Container } from '../grid/container/Container';
import { Section } from './Section';

const meta = {
    title: 'Atoms/Section',
    component: Section,
    // Full width, so a section runs from edge to edge as it does on a page.
    parameters: {
        layout: 'fullscreen',
    },
    args: {
        noPaddingTop: false,
        children: (
            <Container>
                <ColumnBox>Section content</ColumnBox>
            </Container>
        ),
    },
    argTypes: {
        children: { control: false },
    },
} satisfies Meta<typeof Section>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const FollowingEachOther: Story = {
    render: () => (
        <>
            <Container>
                <StoryExplanation>
                    Three sections below each other, each with a box for its content. A section pads its content at the
                    top and bottom, so the gap between two boxes is the bottom padding of one section plus the top
                    padding of the next. Test it with the viewport menu in the toolbar (the one that lists Phone,
                    Phablet, Tablet, Laptop and Desktop): from Phone to Tablet (768px) each padding is 48px, so the
                    boxes are 96px apart; at Laptop (992px) and Desktop (1200px) each padding is 64px, so they are 128px
                    apart.
                </StoryExplanation>
            </Container>
            <Section>
                <Container>
                    <ColumnBox>First section</ColumnBox>
                </Container>
            </Section>
            <Section>
                <Container>
                    <ColumnBox>Second section</ColumnBox>
                </Container>
            </Section>
            <Section>
                <Container>
                    <ColumnBox>Third section</ColumnBox>
                </Container>
            </Section>
        </>
    ),
};

export const WithoutTopPadding: Story = {
    render: () => (
        <>
            <Container>
                <StoryExplanation>
                    The second section has noPaddingTop, so it follows the first without a doubled gap: only the first
                    section&apos;s bottom padding sits between the boxes. Test it with the viewport menu in the toolbar
                    (the one that lists Phone, Phablet, Tablet, Laptop and Desktop): from Phone to Tablet (768px) the
                    boxes are 48px apart; at Laptop (992px) and Desktop (1200px) they are 64px apart.
                </StoryExplanation>
            </Container>
            <Section>
                <Container>
                    <ColumnBox>Introduction</ColumnBox>
                </Container>
            </Section>
            <Section noPaddingTop>
                <Container>
                    <ColumnBox>Section with noPaddingTop</ColumnBox>
                </Container>
            </Section>
        </>
    ),
};
