import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { ForcedStateWrapper } from '@/.storybook/components/forced-state-wrapper/ForcedStateWrapper';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { ContainingBlock } from '@/.storybook/components/containing-block/ContainingBlock';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { SkipLink } from './SkipLink';

const meta = {
    title: 'Atoms/SkipLink',
    component: SkipLink,
} satisfies Meta<typeof SkipLink>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The docs page's live example. Only on the docs page (!dev keeps it out of
 * the sidebar).
 */
export const Default: Story = {
    tags: ['!dev'],
    decorators: [
        Story => (
            <ContainingBlock>
                <Story />
            </ContainingBlock>
        ),
    ],
};

export const States: Story = {
    parameters: {
        pseudo: { focusVisible: '[data-state="focus"] [href="#main"]' },
    },
    render: () => (
        <>
            <StoryExplanation>
                The root layout renders it first on every page. It&apos;s hidden until it gets keyboard focus, then
                shown in the top left corner, and it moves focus to the page&apos;s main content. Click next to the
                examples and press Tab to focus the first one.
            </StoryExplanation>
            <ExampleGroup layout="full-width">
                <LabeledExample label="default">
                    <ContainingBlock>
                        <SkipLink />
                    </ContainingBlock>
                </LabeledExample>
                <LabeledExample label="focus">
                    <ContainingBlock>
                        <ForcedStateWrapper state="focus">
                            <SkipLink />
                        </ForcedStateWrapper>
                    </ContainingBlock>
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};
