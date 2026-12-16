import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { Text } from '../text/Text';
import { Separator } from './Separator';

const meta = {
    title: 'Atoms/Separator',
    component: Separator,
    args: {
        orientation: 'horizontal',
    },
} satisfies Meta<typeof Separator>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Horizontal: Story = {
    render: () => (
        <ExampleGroup layout="stacked">
            <Text noMarginBottom>The paragraph above the separator.</Text>
            <Separator />
            <Text>The paragraph below the separator.</Text>
        </ExampleGroup>
    ),
};

export const Vertical: Story = {
    render: () => (
        <ExampleGroup>
            <Text>First item</Text>
            <Separator orientation="vertical" />
            <Text>Second item</Text>
            <Separator orientation="vertical" />
            <Text>Third item</Text>
        </ExampleGroup>
    ),
};
