import type { Meta, StoryObj } from '@storybook/nextjs';
import { PageBox } from '@/.storybook/components/page-box/PageBox';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { LayoutProvider } from '@/providers/layout-provider/LayoutProvider';
import { Header } from './Header';

const meta = {
    title: 'Organisms/Header',
    component: Header,
    parameters: {
        layout: 'fullscreen',
    },
    decorators: [
        Story => (
            <LayoutProvider>
                <Story />
            </LayoutProvider>
        ),
    ],
} satisfies Meta<typeof Header>;

export default meta;

type Story = StoryObj<typeof meta>;

// The docs page's live example. Only on the docs page (!dev keeps it out of the sidebar).
export const Default: Story = {
    tags: ['!dev'],
};

export const HideOnScroll: Story = {
    parameters: {
        docs: { story: { inline: false, iframeHeight: 480 } },
    },
    render: () => (
        <>
            <Header />
            <PageBox>
                <StoryExplanation>
                    Scroll down the page: the header stays at the top until it slides up out of view. Scroll back up a
                    little and it slides back down; a scroll up of less than 32px leaves it hidden. It works the same at
                    every size in the toolbar&apos;s viewport menu.
                </StoryExplanation>
            </PageBox>
        </>
    ),
};
