import type { Meta, StoryObj } from '@storybook/nextjs';
import { Heading } from '../heading/Heading';
import { Eyebrow } from './Eyebrow';

const meta = {
    title: 'Atoms/Eyebrow',
    component: Eyebrow,
    args: {
        children: 'Our services',
    },
} satisfies Meta<typeof Eyebrow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const AboveAHeading: Story = {
    render: () => (
        <hgroup>
            <Eyebrow>Our services</Eyebrow>
            <Heading level={2}>Everything you need for the day itself</Heading>
        </hgroup>
    ),
};
