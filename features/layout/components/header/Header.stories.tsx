import type { Meta, StoryObj } from '@storybook/nextjs';
import { PageBox } from '@/.storybook/components/page-box/PageBox';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { dictionary } from '@/dictionary/dictionary';
import { LayoutProvider } from '@/providers/layout-provider/LayoutProvider';
import { Header } from './Header';

const meta = {
    title: 'Organisms/Header',
    component: Header,
    parameters: {
        layout: 'fullscreen',
        // usePathname reads the current path from Storybook's Next.js App Router mock.
        nextjs: { appDirectory: true },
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

export const Desktop: Story = {
    globals: {
        viewport: { value: 'desktop', isRotated: false },
    },
    render: () => (
        <>
            <StoryExplanation>
                From Laptop (992px) up, the logo is followed by the navigation and the contact button. Below Laptop they
                make way for the contact icon button and the menu button. Pick Laptop (992px) or Desktop (1200px) in the
                toolbar&apos;s viewport menu to see the navigation, and Phone to Tablet (768px) to see the icon buttons.
            </StoryExplanation>
            <Header />
        </>
    ),
};

export const DesktopDropdownOpen: Story = {
    globals: {
        viewport: { value: 'desktop', isRotated: false },
    },
    parameters: {
        docs: { story: { inline: false, iframeHeight: 320 } },
    },
    render: () => (
        <>
            <StoryExplanation>
                The story opens the Products dropdown by clicking its trigger. View it at Laptop (992px) or Desktop
                (1200px) in the toolbar&apos;s viewport menu.
            </StoryExplanation>
            <Header />
        </>
    ),
    play: async ({ canvas, userEvent }) => {
        const productsTrigger = await canvas.findByRole('button', {
            name: dictionary('mainNavigation.links.products'),
        });

        await userEvent.click(productsTrigger);
    },
};

export const Mobile: Story = {
    globals: {
        viewport: { value: 'phone', isRotated: false },
    },
    render: () => (
        <>
            <StoryExplanation>
                From Phone up to Tablet (768px), the logo is followed by the contact icon button and the menu button.
                Pick one of those sizes in the toolbar&apos;s viewport menu; from Laptop (992px) up, the navigation and
                the contact button take their place.
            </StoryExplanation>
            <Header />
        </>
    ),
};

export const MobileMenuOpen: Story = {
    globals: {
        viewport: { value: 'phone', isRotated: false },
    },
    parameters: {
        docs: { story: { inline: false, iframeHeight: 640 } },
    },
    render: () => (
        <>
            <StoryExplanation>
                The story opens the menu by clicking the menu button. The panel hangs below the header and fills the
                rest of the viewport, while the logo, the contact icon button and the X stay usable. View it from Phone
                to Tablet (768px) in the toolbar&apos;s viewport menu.
            </StoryExplanation>
            <Header />
        </>
    ),
    play: async ({ canvas, userEvent }) => {
        const menuButton = await canvas.findByRole('button', { name: dictionary('mobileNavigation.menu') });

        await userEvent.click(menuButton);
    },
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
                    little and it slides back down; a scroll up of less than 32px leaves it hidden. Tab to a link in the
                    hidden header and it comes back too. It works the same at every size in the toolbar&apos;s viewport
                    menu.
                </StoryExplanation>
            </PageBox>
        </>
    ),
};
