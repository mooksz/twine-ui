import type { Meta, StoryObj } from '@storybook/nextjs';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { OptionCardGroup } from './OptionCardGroup';

const meta = {
    title: 'Molecules/OptionCardGroup',
    component: OptionCardGroup,
    args: {
        legend: 'Extras',
        description: 'Pick as many as you like.',
        name: 'extras',
        defaultValue: ['card', 'engraving'],
        options: [
            {
                value: 'gift-wrap',
                label: 'Gift wrap',
                price: '€5',
                image: {
                    src: 'https://images.pexels.com/photos/1303080/pexels-photo-1303080.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
                },
            },
            {
                value: 'card',
                label: 'Greeting card',
                price: '€3',
                image: {
                    src: 'https://images.pexels.com/photos/7430705/pexels-photo-7430705.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
                },
            },
            {
                value: 'express',
                label: 'Express delivery',
                price: '€10',
                image: {
                    src: 'https://images.pexels.com/photos/4440801/pexels-photo-4440801.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
                },
            },
            {
                value: 'engraving',
                label: 'Engraving',
                price: '€15',
                image: {
                    src: 'https://images.pexels.com/photos/1303080/pexels-photo-1303080.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
                },
            },
            {
                value: 'warranty',
                label: 'Extended warranty',
                price: '€25',
                image: {
                    src: 'https://images.pexels.com/photos/7430705/pexels-photo-7430705.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
                },
            },
            {
                value: 'assembly',
                label: 'Assembly service',
                price: '€40',
                image: {
                    src: 'https://images.pexels.com/photos/4440801/pexels-photo-4440801.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
                },
            },
        ],
    },
    argTypes: {
        options: { control: false },
    },
} satisfies Meta<typeof OptionCardGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Grid: Story = {
    render: args => (
        <>
            <StoryExplanation>
                The group lays its cards out in the grid and submits the checked values under its name. Test it with the
                viewport menu in the toolbar (the one that lists Phone, Phablet, Tablet, Laptop and Desktop): a Phone
                shows one card per row, a Phablet two, a Tablet three, a Laptop and a Desktop four.
            </StoryExplanation>
            <OptionCardGroup {...args} />
        </>
    ),
};

export const SameHeight: Story = {
    args: {
        defaultValue: [],
        options: [
            {
                value: 'card',
                label: 'Greeting card with a handwritten message',
                price: '€3',
                image: {
                    src: 'https://images.pexels.com/photos/7430705/pexels-photo-7430705.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
                },
            },
            {
                value: 'express',
                label: 'Express delivery',
                image: {
                    src: 'https://images.pexels.com/photos/4440801/pexels-photo-4440801.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
                },
            },
            {
                value: 'gift-wrap',
                label: 'Gift wrap',
                labelSrOnly: true,
                price: '€5',
                image: {
                    src: 'https://images.pexels.com/photos/1303080/pexels-photo-1303080.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
                },
            },
            {
                value: 'engraving',
                label: 'Engraving',
                labelSrOnly: true,
                image: {
                    src: 'https://images.pexels.com/photos/1303080/pexels-photo-1303080.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
                },
            },
        ],
    },
    render: args => (
        <>
            <StoryExplanation>
                Cards in a row are as tall as the tallest one, with their content at the top. From left to right: a long
                label, no price, a hidden label (labelSrOnly), and a hidden label without a price.
            </StoryExplanation>
            <OptionCardGroup {...args} />
        </>
    ),
};

export const Invalid: Story = {
    args: {
        defaultValue: [],
        error: 'Pick at least one.',
    },
};
