import type { Meta, StoryObj } from '@storybook/nextjs';
import type { Route } from 'next';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { SectionHeader } from './SectionHeader';

const meta = {
    title: 'Molecules/SectionHeader',
    component: SectionHeader,
    args: {
        title: 'Choose your plan',
        headingLevel: 2,
        eyebrow: 'Plans',
        intro: 'Three plans, each with its own strengths. Compare them and pick the one that fits.',
    },
    argTypes: {
        actionIcon: { control: false },
    },
} satisfies Meta<typeof SectionHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Section: Story = {
    render: args => (
        <>
            <StoryExplanation>
                The header above a section: an eyebrow, a level 2 heading and an intro in body text. The intro stops at
                a readable width. Test it with the viewport menu in the toolbar (the one that lists Phone, Phablet,
                Tablet, Laptop and Desktop): Phone and Phablet wrap the intro across the full width, Tablet, Laptop and
                Desktop stop it at 40rem, with room to its right.
            </StoryExplanation>
            <SectionHeader {...args} />
        </>
    ),
    args: {
        intro: 'Three plans, each with its own strengths. Every plan includes support and free updates, so you can compare them on what matters to you and pick the one that fits.',
    },
};

export const PageIntro: Story = {
    render: args => (
        <>
            <StoryExplanation>
                The intro at the top of a page: a level 1 heading, without an eyebrow, and an intro in large text. It
                looks the same at every size in the viewport menu (Phone … Desktop), apart from the intro wrapping.
            </StoryExplanation>
            <SectionHeader {...args} />
        </>
    ),
    args: {
        title: 'Our plans',
        headingLevel: 1,
        eyebrow: undefined,
        intro: 'Every plan includes support and free updates. Compare them below and pick the one that fits.',
    },
};

export const WithBadge: Story = {
    render: args => (
        <>
            <StoryExplanation>
                A Badge above the title, e.g. the step of a process. It looks the same at every size in the viewport
                menu (Phone … Desktop).
            </StoryExplanation>
            <SectionHeader {...args} />
        </>
    ),
    args: {
        title: 'Design your card',
        headingLevel: 1,
        eyebrow: undefined,
        badge: 'Step 2 of 5',
        intro: 'Part of the ordering process: pick a design and make it your own.',
    },
};

export const WithLink: Story = {
    render: args => (
        <>
            <StoryExplanation>
                A link with an arrow, e.g. to everything the section shows a few of. Test it with the viewport menu in
                the toolbar (the one that lists Phone, Phablet, Tablet, Laptop and Desktop): Phone and Phablet show the
                link below the intro, Tablet, Laptop and Desktop on the right of the title, in line with the
                intro&apos;s last line.
            </StoryExplanation>
            <SectionHeader {...args} />
        </>
    ),
    args: {
        href: '/' as Route,
        actionLabel: 'View all plans',
    },
};
