import type { Meta, StoryObj } from '@storybook/nextjs';
import { HeaderPlaceholder } from '@/.storybook/components/header-placeholder/HeaderPlaceholder';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { LayoutProvider } from '@/providers/layout-provider/LayoutProvider';
import { MainNavigation } from './MainNavigation';

const meta = {
    title: 'Organisms/MainNavigation',
    component: MainNavigation,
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
} satisfies Meta<typeof MainNavigation>;

export default meta;

type Story = StoryObj<typeof meta>;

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
                MainNavigation is the site&apos;s main menu: one list of links, shown in the way that fits the screen.
                From Laptop (992px) up it&apos;s the DesktopNavigation: the links in a row, with a dropdown for a group
                of links. It has no links yet: add yours to its items. Pick Laptop (992px) or Desktop (1200px) in the
                toolbar&apos;s viewport menu.
            </StoryExplanation>
            <HeaderPlaceholder>
                <MainNavigation />
            </HeaderPlaceholder>
        </>
    ),
};

export const Mobile: Story = {
    globals: {
        viewport: { value: 'phone', isRotated: false },
    },
    parameters: {
        docs: { story: { inline: false, iframeHeight: 560 } },
    },
    render: () => (
        <>
            <StoryExplanation>
                Below Laptop (992px), the same links are the MobileNavigation: a menu button that opens a panel below
                the header, empty until you add links. It tells LayoutProvider when the panel opens and closes, so the
                page behind it goes inert. The dashed bar stands in for the header. Pick Phone to Tablet (768px) in the
                toolbar&apos;s viewport menu and press the menu button.
            </StoryExplanation>
            <HeaderPlaceholder>
                <MainNavigation />
            </HeaderPlaceholder>
        </>
    ),
};
