import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Accordion } from './Accordion';

const ITEMS = [
    {
        value: 'shipping',
        title: 'How long does shipping take?',
        content: 'Orders ship the next working day and arrive within three working days.',
    },
    {
        value: 'returns',
        title: 'Can I return an order?',
        content: 'You can return an order within thirty days, as long as it is unused and in its original packaging.',
    },
    {
        value: 'payment',
        title: 'Which payment methods can I use?',
        content: 'You can pay by card, bank transfer or invoice.',
    },
];

const meta = {
    title: 'Atoms/Accordion',
    component: Accordion,
    args: {
        items: ITEMS,
    },
} satisfies Meta<typeof Accordion>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Collapsed: Story = {};

export const OneOpen: Story = {
    render: args => (
        <>
            <StoryExplanation>
                One item starts open through defaultValue. Opening another item closes it: only one item is open at a
                time.
            </StoryExplanation>
            <Accordion {...args} />
        </>
    ),
    args: {
        defaultValue: ['shipping'],
    },
};

export const Multiple: Story = {
    render: args => (
        <>
            <StoryExplanation>
                With multiple, opening an item leaves the others as they are, so several can be open at once. Here two
                start open through defaultValue.
            </StoryExplanation>
            <Accordion {...args} />
        </>
    ),
    args: {
        multiple: true,
        defaultValue: ['shipping', 'returns'],
    },
};

export const States: Story = {
    parameters: {
        pseudo: {
            hover: '[data-state="hover"] button',
            focusVisible: '[data-state="focus"] button',
        },
    },
    render: () => (
        <>
            {(['default', 'hover', 'focus'] as const).map((state, index) => (
                <ExampleGroup key={state} title={state} layout="full-width">
                    <Accordion items={[ITEMS[index]]} data-state={state} />
                </ExampleGroup>
            ))}
        </>
    ),
};
