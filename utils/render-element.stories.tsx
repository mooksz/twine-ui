import type { Meta, StoryObj } from '@storybook/nextjs';
import type { ComponentProps } from 'react';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { renderElement, type RenderElementProps } from './render-element';

function Box(props: Readonly<RenderElementProps<'div'>>) {
    return renderElement({ defaultTagName: 'div', props });
}

function Anchor(props: Readonly<ComponentProps<'a'>>) {
    const { children, ...rest } = props;

    return <a {...rest}>{children}</a>;
}

const meta = {
    title: 'Utilities/renderElement',
    component: Box,
    args: {
        children: 'Content',
    },
    argTypes: {
        render: { control: false },
    },
} satisfies Meta<typeof Box>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const DefaultTag: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Without a render element, the component renders its default tag, here a div, with all its props.
            </StoryExplanation>
            <Box title="A div with a title" render={undefined}>
                Content in a div
            </Box>
        </>
    ),
};

export const RenderElement: Story = {
    render: () => (
        <>
            <StoryExplanation>
                With a render element, the component renders that element instead of its default tag, whether a tag or a
                component. The props of both merge: class names, styles and event handlers combine, and the render
                element&apos;s own props win. The browser&apos;s own styles show which element was rendered. It&apos;s
                SSR safe: renderElement uses no hooks, so a component built on it can stay a Server Component and render
                on the server.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="li">
                    <ul>
                        <Box render={<li />}>Content in a list item</Box>
                    </ul>
                </LabeledExample>
                <LabeledExample label="component">
                    <Box render={<Anchor href="https://example.com" />}>Content in a link component</Box>
                </LabeledExample>
                <LabeledExample label="button">
                    <Box render={<button type="button">Content in a button</button>} />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};
