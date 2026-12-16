import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { Text } from './Text';

const meta = {
    title: 'Atoms/Text',
    component: Text,
    args: {
        size: 'md',
        children:
            'A paragraph of body text. It runs on for a few sentences, the way real copy on a page does, so it fills more than one line and shows the line height between them. Each size keeps its own line height, so the spacing grows and shrinks along with the text.',
    },
    argTypes: {
        render: { control: false },
    },
} satisfies Meta<typeof Text>;

export default meta;

type Story = StoryObj<typeof meta>;

const SIZES = ['lg', 'md', 'sm'] as const;

export const Default: Story = {
    tags: ['!dev'],
};

export const Sizes: Story = {
    render: () => (
        <ExampleGroup layout="stacked">
            {SIZES.map(size => (
                <LabeledExample key={size} label={`size ${size}`}>
                    <Text size={size}>
                        A paragraph of body text. It runs on for a few sentences, the way real copy on a page does, so
                        it fills more than one line and shows the line height between them. Each size keeps its own line
                        height, so the spacing grows and shrinks along with the text.
                    </Text>
                </LabeledExample>
            ))}
        </ExampleGroup>
    ),
};

export const Muted: Story = {
    args: {
        muted: true,
    },
};
