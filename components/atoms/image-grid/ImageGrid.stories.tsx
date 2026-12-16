import type { Meta, StoryObj } from '@storybook/nextjs';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { ImageGrid } from './ImageGrid';

function pexelsUrl(id: number) {
    return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb`;
}

const FRIENDS_WITH_BALLOONS = {
    src: pexelsUrl(9475959),
    alt: 'Three friends holding balloons',
    width: 600,
    height: 600,
};

const SELFIE = { src: pexelsUrl(7314038), alt: 'Two friends taking a selfie', width: 600, height: 600 };

const NEON_LOUNGE = {
    src: pexelsUrl(15170068),
    alt: 'A lounge with a neon sign and string lights',
    width: 600,
    height: 600,
};

const DANCERS = { src: pexelsUrl(39211363), alt: 'Four dancers under pink light', width: 600, height: 600 };

const BOKEH = { src: pexelsUrl(912592), alt: 'Grass in front of blurred coloured lights', width: 600, height: 600 };

const DANCE_FLOOR = {
    src: pexelsUrl(2240772),
    alt: 'A man pointing at the camera on a dance floor',
    width: 600,
    height: 600,
};

const meta = {
    title: 'Atoms/ImageGrid',
    component: ImageGrid,
    args: {
        layout: 'grid',
        images: [FRIENDS_WITH_BALLOONS, SELFIE, NEON_LOUNGE, DANCERS, BOKEH, DANCE_FLOOR],
    },
    argTypes: {
        images: { control: false },
    },
} satisfies Meta<typeof ImageGrid>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Grid: Story = {
    render: args => (
        <>
            <StoryExplanation>
                Six photos as even tiles with rounded corners, cropped to fill. Test it with the viewport menu in the
                toolbar (the one that lists Phone, Phablet, Tablet, Laptop and Desktop): Phone and Phablet show one
                photo per row, Tablet two, Laptop and Desktop three.
            </StoryExplanation>
            <ImageGrid {...args} />
        </>
    ),
};

export const Masonry: Story = {
    render: args => (
        <>
            <StoryExplanation>
                Ten photos, tall, wide and square, each at its own height. They read left to right: the first photos sit
                side by side across the top, and each next one goes to the shortest column. Test it with the viewport
                menu in the toolbar (the one that lists Phone, Phablet, Tablet, Laptop and Desktop): Phone and Phablet
                show one column, Tablet two, Laptop and Desktop three.
            </StoryExplanation>
            <ImageGrid {...args} />
        </>
    ),
    args: {
        layout: 'masonry',
        images: [
            {
                src: pexelsUrl(9089211),
                alt: 'A woman in a hat in front of a tunnel of lights',
                width: 600,
                height: 900,
            },
            { src: pexelsUrl(7315463), alt: 'Neon signs on a brick wall', width: 600, height: 400 },
            FRIENDS_WITH_BALLOONS,
            { src: pexelsUrl(2449446), alt: 'Paper glasses and signs on a table', width: 600, height: 400 },
            {
                src: pexelsUrl(18504863),
                alt: 'Two chairs under an arch of white flowers',
                width: 600,
                height: 900,
            },
            SELFIE,
            DANCE_FLOOR,
            NEON_LOUNGE,
            BOKEH,
            DANCERS,
        ],
    },
};

export const FourColumnsOnDesktop: Story = {
    render: args => (
        <>
            <StoryExplanation>
                The masonry photos with columnsDesktop set to 4. Each screen size takes its own number of columns, and a
                size without one keeps the count of the size below it. Test it with the viewport menu in the toolbar
                (the one that lists Phone, Phablet, Tablet, Laptop and Desktop): Phone and Phablet show one column,
                Tablet two, Laptop three and Desktop four.
            </StoryExplanation>
            <ImageGrid {...args} />
        </>
    ),
    args: {
        ...Masonry.args,
        columnsDesktop: 4,
    },
};
