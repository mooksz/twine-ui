import type { Meta, StoryObj } from '@storybook/nextjs';
import { Funnel } from 'lucide-react';
import { useState, type ComponentProps, type ReactNode } from 'react';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Button } from '../button/Button';
import { CheckboxGroup } from '../checkbox-group/CheckboxGroup';
import { RadioGroup } from '../radio-group/RadioGroup';
import { Drawer } from './Drawer';

const CATEGORY_OPTIONS = [
    { value: 'shoes', label: 'Shoes' },
    { value: 'bags', label: 'Bags' },
    { value: 'accessories', label: 'Accessories' },
];

const SORT_OPTIONS = [
    { value: 'newest', label: 'Newest' },
    { value: 'price-low-to-high', label: 'Price: low to high' },
    { value: 'price-high-to-low', label: 'Price: high to low' },
];

const SIDE_EXPLANATION = (
    <StoryExplanation>
        The side prop sets the edge the drawer slides in from: left, right (the default), top or bottom. To close it,
        swipe it back towards that edge.
    </StoryExplanation>
);

const meta = {
    title: 'Atoms/Drawer',
    component: Drawer,
    args: {
        trigger: (
            <Button variant="secondary" icon={<Funnel />}>
                Filters
            </Button>
        ),
        title: 'Filters',
    },
    argTypes: {
        side: { control: 'inline-radio', options: ['left', 'right', 'top', 'bottom'] },
        trigger: { control: false },
        children: { control: false },
    },
    parameters: {
        /**
         * An open drawer covers the page it renders on, so on the docs page each
         * story gets its own frame.
         */
        docs: { story: { inline: false, iframeHeight: 560 } },
    },
} satisfies Meta<typeof Drawer>;

export default meta;

type Story = StoryObj<typeof meta>;

type FiltersDrawerExampleProps = Omit<ComponentProps<typeof Drawer>, 'open' | 'onOpenChange' | 'children'> & {
    explanation?: ReactNode;
};

function FiltersDrawerExample(props: Readonly<FiltersDrawerExampleProps>) {
    const { defaultOpen = false, explanation, ...rest } = props;
    const [open, setOpen] = useState(defaultOpen);

    return (
        <Drawer open={open} onOpenChange={setOpen} {...rest}>
            {explanation}
            <ExampleGroup layout="full-width">
                <CheckboxGroup legend="Category" options={CATEGORY_OPTIONS} defaultValue={['shoes']} />
                <RadioGroup legend="Sort by" required options={SORT_OPTIONS} defaultValue="newest" />
                <Button onClick={() => setOpen(false)}>Apply</Button>
            </ExampleGroup>
        </Drawer>
    );
}

export const Default: Story = {
    tags: ['!dev'],
    render: args => <FiltersDrawerExample {...args} />,
};

export const Closed: Story = {
    render: args => (
        <>
            <StoryExplanation>
                Press the Filters button to open the drawer. It slides in from the right and closes with Escape, its
                close button or a click on the backdrop, and focus returns to the button.
            </StoryExplanation>
            <FiltersDrawerExample {...args} />
        </>
    ),
};

export const Open: Story = {
    render: args => <FiltersDrawerExample {...args} defaultOpen />,
};

export const OpenWithDescription: Story = {
    render: args => <FiltersDrawerExample {...args} description="Narrow down the products you see." defaultOpen />,
};

export const OpenWithHiddenTitle: Story = {
    render: args => (
        <>
            <StoryExplanation>
                With titleSrOnly the title is hidden on screen, but screen readers read it out as the drawer&apos;s
                name. Hide it only when the content makes clear what the drawer is for, like the Category and Sort by
                groups do here.
            </StoryExplanation>
            <FiltersDrawerExample {...args} titleSrOnly defaultOpen />
        </>
    ),
};

export const OpenFromLeft: Story = {
    render: args => (
        <>
            {SIDE_EXPLANATION}
            <FiltersDrawerExample {...args} side="left" explanation={SIDE_EXPLANATION} defaultOpen />
        </>
    ),
};

export const OpenFromTop: Story = {
    render: args => <FiltersDrawerExample {...args} side="top" defaultOpen />,
};

export const OpenFromBottom: Story = {
    render: args => <FiltersDrawerExample {...args} side="bottom" defaultOpen />,
};
