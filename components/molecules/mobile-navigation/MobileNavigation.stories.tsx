import type { Meta, StoryObj } from '@storybook/nextjs';
import type { Route } from 'next';
import { HeaderPlaceholder } from '@/.storybook/components/header-placeholder/HeaderPlaceholder';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { LayoutProvider } from '@/providers/layout-provider/LayoutProvider';
import { MobileNavigation } from './MobileNavigation';

const meta = {
    title: 'Molecules/MobileNavigation',
    component: MobileNavigation,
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
    argTypes: {
        containerRef: { control: false },
    },
    decorators: [
        Story => (
            <LayoutProvider>
                <Story />
            </LayoutProvider>
        ),
    ],
    render: args => (
        <HeaderPlaceholder>
            <MobileNavigation {...args} />
        </HeaderPlaceholder>
    ),
    parameters: {
        layout: 'fullscreen',
        // usePathname reads the current path from Storybook's Next.js App Router mock.
        nextjs: { appDirectory: true },
        docs: { story: { inline: false, iframeHeight: 480 } },
    },
} satisfies Meta<typeof MobileNavigation>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Closed: Story = {};

export const Open: Story = {
    render: args => (
        <>
            <HeaderPlaceholder>
                <MobileNavigation {...args} />
            </HeaderPlaceholder>
            <StoryExplanation>
                The navigation starts open through defaultOpen. The dashed bar stands in for the header it sits in: the
                panel hangs below it and fills the rest of the viewport. The X, Escape, a click on the backdrop or
                moving focus out of the navigation closes it.
            </StoryExplanation>
        </>
    ),
    args: {
        defaultOpen: true,
    },
};

export const LongNavigation: Story = {
    render: args => (
        <>
            <HeaderPlaceholder>
                <MobileNavigation {...args} />
            </HeaderPlaceholder>
            <StoryExplanation>
                A navigation taller than the screen scrolls inside its panel. The bar above it and the page behind it
                stay where they are. Pick a size in the toolbar&apos;s viewport menu: from Phone to Desktop, scroll the
                navigation to reach its last link.
            </StoryExplanation>
        </>
    ),
    args: {
        defaultOpen: true,
        items: [
            {
                label: 'Products',
                items: [
                    { label: 'All products', href: '/products' as Route },
                    { label: 'Shoes', href: '/products/shoes' as Route },
                    { label: 'Bags', href: '/products/bags' as Route },
                    { label: 'Jackets', href: '/products/jackets' as Route },
                    { label: 'Watches', href: '/products/watches' as Route },
                    { label: 'Hats', href: '/products/hats' as Route },
                    { label: 'Scarves', href: '/products/scarves' as Route },
                    { label: 'Sunglasses', href: '/products/sunglasses' as Route },
                ],
            },
            {
                label: 'Services',
                items: [
                    { label: 'All services', href: '/services' as Route },
                    { label: 'Delivery', href: '/services/delivery' as Route },
                    { label: 'Returns', href: '/services/returns' as Route },
                    { label: 'Repairs', href: '/services/repairs' as Route },
                    { label: 'Gift cards', href: '/services/gift-cards' as Route },
                    { label: 'Gift wrapping', href: '/services/gift-wrapping' as Route },
                ],
            },
            {
                label: 'Company',
                items: [
                    { label: 'About us', href: '/company' as Route },
                    { label: 'Careers', href: '/company/careers' as Route },
                    { label: 'Press', href: '/company/press' as Route },
                    { label: 'Sustainability', href: '/company/sustainability' as Route },
                    { label: 'Stores', href: '/company/stores' as Route },
                    { label: 'Partners', href: '/company/partners' as Route },
                ],
            },
            {
                label: 'Help',
                items: [
                    { label: 'Help centre', href: '/help' as Route },
                    { label: 'Order status', href: '/help/order-status' as Route },
                    { label: 'Payment', href: '/help/payment' as Route },
                    { label: 'Sizing', href: '/help/sizing' as Route },
                    { label: 'Warranty', href: '/help/warranty' as Route },
                    { label: 'Privacy', href: '/help/privacy' as Route },
                ],
            },
            { label: 'Blog', href: '/blog' as Route },
            { label: 'FAQ', href: '/faq' as Route },
            { label: 'Newsletter', href: '/newsletter' as Route },
            { label: 'Contact', href: '/contact' as Route },
        ],
    },
};

export const CurrentPage: Story = {
    render: args => (
        <>
            <HeaderPlaceholder>
                <MobileNavigation {...args} />
            </HeaderPlaceholder>
            <StoryExplanation>
                The current page here is Shoes, from the Products group. Its link is marked as the current page.
            </StoryExplanation>
        </>
    ),
    args: {
        defaultOpen: true,
    },
    parameters: {
        nextjs: { appDirectory: true, navigation: { pathname: '/products/shoes' } },
    },
};
