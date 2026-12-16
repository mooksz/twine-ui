import type { Meta, StoryObj } from '@storybook/nextjs';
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
