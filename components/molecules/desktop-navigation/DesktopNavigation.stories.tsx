import type { Meta, StoryObj } from '@storybook/nextjs';
import type { Route } from 'next';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { DesktopNavigation } from './DesktopNavigation';

const meta = {
    title: 'Molecules/DesktopNavigation',
    component: DesktopNavigation,
    args: {
        label: 'Main',
        items: [
            {
                label: 'Products',
                items: [
                    { label: 'All products', href: '/products' as Route },
                    { label: 'Shoes', href: '/products/shoes' as Route },
                    { label: 'Bags', href: '/products/bags' as Route },
                ],
            },
            { label: 'Blog', href: '/blog' as Route },
            { label: 'About', href: '/about' as Route },
            { label: 'Contact', href: '/contact' as Route },
        ],
    },
    parameters: {
        // usePathname reads the current path from Storybook's Next.js App Router mock.
        nextjs: { appDirectory: true },
        /**
         * An open panel hangs below the navigation, so on the docs page each
         * story gets its own frame, tall enough to show it.
         */
        docs: { story: { inline: false, iframeHeight: 240 } },
    },
} satisfies Meta<typeof DesktopNavigation>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Closed: Story = {};

export const PanelOpen: Story = {
    render: args => (
        <>
            <StoryExplanation>
                A group&apos;s panel starts open through defaultValue, the group&apos;s label. Hover or click a
                group&apos;s trigger, or focus it and press Enter or Space, to open its panel; Escape closes it.
            </StoryExplanation>
            <DesktopNavigation {...args} />
        </>
    ),
    args: {
        defaultValue: 'Products',
    },
};

export const CurrentPage: Story = {
    render: args => (
        <>
            <StoryExplanation>
                The current page here is Shoes, in the Products group. Its link is marked as the current page, and the
                Products trigger shows it holds the current page too.
            </StoryExplanation>
            <DesktopNavigation {...args} />
        </>
    ),
    args: {
        defaultValue: 'Products',
    },
    parameters: {
        nextjs: { appDirectory: true, navigation: { pathname: '/products/shoes' } },
    },
};
