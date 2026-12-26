import type { Meta, StoryObj } from '@storybook/nextjs';
import { ScrollBox } from '@/.storybook/components/scroll-box/ScrollBox';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';

const meta = {
    title: 'Foundations/Scrollbar',
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    parameters: {
        a11y: {
            config: {
                // Only shows what the scrollbar looks like.
                rules: [{ id: 'scrollable-region-focusable', enabled: false }],
            },
        },
    },
    render: () => (
        <>
            <StoryExplanation>
                Every scrollable area, the page included, gets a thin scrollbar in the primary color on a transparent
                track. Scroll the box to see it.
            </StoryExplanation>
            <ScrollBox>
                <p>
                    Every scrollable area on the site uses the same scrollbar, so a long list, a dialog and the page
                    itself look alike.
                </p>
                <p>
                    The scrollbar is thin, in the primary color, on a transparent track that shows the surface behind
                    it.
                </p>
                <p>
                    It comes from the native scrollbar-color and scrollbar-width properties in reset.css, set on every
                    element.
                </p>
                <p>A browser without those properties keeps its own scrollbar, which still works the same way.</p>
                <p>
                    On macOS, with scroll bars set to show only while scrolling, it appears when you scroll and fades
                    out after.
                </p>
                <p>Keep scrolling to reach the end of this box.</p>
            </ScrollBox>
        </>
    ),
};
