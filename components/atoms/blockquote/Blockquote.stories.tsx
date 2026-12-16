import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { Blockquote } from './Blockquote';

const meta = {
    title: 'Atoms/Blockquote',
    component: Blockquote,
    args: {
        attribution: 'Jane Doe, customer',
        children:
            'A quote that someone said about the product. It runs on for a few sentences, the way a real review does, so it fills more than one line of text and shows how the quote wraps next to its border.',
    },
} satisfies Meta<typeof Blockquote>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Attribution: Story = {
    render: () => (
        <ExampleGroup layout="stacked">
            <LabeledExample label="with attribution">
                <Blockquote attribution="Jane Doe, customer">
                    A quote that someone said about the product. It runs on for a few sentences, the way a real review
                    does, so it fills more than one line of text and shows how the quote wraps next to its border.
                </Blockquote>
            </LabeledExample>

            <LabeledExample label="without attribution">
                <Blockquote>
                    A quote that someone said about the product. It runs on for a few sentences, the way a real review
                    does, so it fills more than one line of text and shows how the quote wraps next to its border.
                </Blockquote>
            </LabeledExample>
        </ExampleGroup>
    ),
};
