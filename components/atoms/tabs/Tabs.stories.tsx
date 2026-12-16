import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { InteractionStateExamples } from '@/.storybook/components/interaction-state-examples/InteractionStateExamples';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Tabs } from './Tabs';

const TABS = [
    {
        value: 'overview',
        label: 'Overview',
        content: 'A compact speaker with a warm sound, made for small rooms.',
    },
    {
        value: 'specifications',
        label: 'Specifications',
        content: '20 × 12 × 10 cm, 1.2 kg, up to twelve hours on one charge.',
    },
    {
        value: 'reviews',
        label: 'Reviews',
        content: 'Rated 4.6 out of 5 by 128 customers.',
    },
];

const meta = {
    title: 'Atoms/Tabs',
    component: Tabs,
    args: {
        tabs: TABS,
    },
    argTypes: {
        tabs: { control: false },
    },
} satisfies Meta<typeof Tabs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const States: Story = {
    parameters: {
        pseudo: {
            hover: '[data-state="hover"] [role="tab"]:nth-child(2)',
            focusVisible: '[data-state="focus"] [role="tab"]:nth-child(2)',
        },
    },
    render: () => (
        <>
            <StoryExplanation>
                Each state is shown on the second tab, Specifications. The first tab is selected and carries the
                underline.
            </StoryExplanation>
            <ExampleGroup layout="stacked">
                <InteractionStateExamples
                    renderExample={state => (
                        <Tabs
                            tabs={TABS.map(tab => ({
                                ...tab,
                                disabled: state === 'disabled' && tab.value === 'specifications',
                            }))}
                            data-state={state}
                        />
                    )}
                />
            </ExampleGroup>
        </>
    ),
};
