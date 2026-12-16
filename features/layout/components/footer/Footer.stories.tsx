import type { Meta, StoryObj } from '@storybook/nextjs';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { LayoutProvider } from '@/providers/layout-provider/LayoutProvider';
import { Footer } from './Footer';

const meta = {
    title: 'Organisms/Footer',
    component: Footer,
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
} satisfies Meta<typeof Footer>;

export default meta;

type Story = StoryObj<typeof meta>;

// The docs page's live example. Only on the docs page (!dev keeps it out of the sidebar).
export const Default: Story = {
    tags: ['!dev'],
};

export const Desktop: Story = {
    globals: {
        viewport: { value: 'desktop', isRotated: false },
    },
    render: () => (
        <>
            <StoryExplanation>
                From Laptop (992px) up, the legal links and the actions share one row, under the brand and the social
                links. Tablet (768px) puts the actions side by side under the legal links.
            </StoryExplanation>
            <Footer />
        </>
    ),
};

export const Mobile: Story = {
    globals: {
        viewport: { value: 'phone', isRotated: false },
    },
    render: () => (
        <>
            <StoryExplanation>
                On Phone and Phablet everything stacks: the brand above the social links, the legal links wrapping, and
                the actions full width below each other.
            </StoryExplanation>
            <Footer />
        </>
    ),
};
