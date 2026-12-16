import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { Link } from '../link/Link';
import { List } from './List';
import { ListItem } from './list-item/ListItem';

const meta = {
    title: 'Atoms/List',
    component: List,
    args: {
        ordered: false,
        marker: 'bullet',
        children: [
            <ListItem key="first">Free delivery on every order</ListItem>,
            <ListItem key="second">Returns within thirty days</ListItem>,
            <ListItem key="third">Support by phone and e-mail</ListItem>,
        ],
    },
    argTypes: {
        children: { control: false },
    },
} satisfies Meta<typeof List>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Unordered: Story = {
    render: () => (
        <ExampleGroup>
            <LabeledExample label="unordered">
                <List>
                    <ListItem>Free delivery on every order</ListItem>
                    <ListItem>Returns within thirty days</ListItem>
                    <ListItem>Support by phone and e-mail</ListItem>
                </List>
            </LabeledExample>
        </ExampleGroup>
    ),
};

export const Ordered: Story = {
    render: () => (
        <ExampleGroup>
            <LabeledExample label="ordered">
                <List ordered>
                    <ListItem>Choose a product</ListItem>
                    <ListItem>Fill in the order form</ListItem>
                    <ListItem>Receive the confirmation by e-mail</ListItem>
                    <ListItem>
                        <strong>Done!</strong> We take care of the rest
                    </ListItem>
                </List>
            </LabeledExample>
        </ExampleGroup>
    ),
};

export const Check: Story = {
    render: () => (
        <ExampleGroup>
            <LabeledExample label="bullet">
                <List>
                    <ListItem>Free delivery on every order</ListItem>
                    <ListItem>Returns within thirty days</ListItem>
                    <ListItem>Support by phone and e-mail</ListItem>
                </List>
            </LabeledExample>
            <LabeledExample label="check">
                <List marker="check">
                    <ListItem>Free delivery on every order</ListItem>
                    <ListItem>Returns within thirty days</ListItem>
                    <ListItem>Support by phone and e-mail</ListItem>
                </List>
            </LabeledExample>
        </ExampleGroup>
    ),
};

export const NestedUnordered: Story = {
    render: () => (
        <ExampleGroup>
            <LabeledExample label="nested unordered">
                <List>
                    <ListItem>Free delivery on every order</ListItem>
                    <ListItem>
                        Shipping options
                        <List>
                            <ListItem>Standard delivery</ListItem>
                            <ListItem>Express delivery</ListItem>
                        </List>
                    </ListItem>
                    <ListItem>Support by phone and e-mail</ListItem>
                </List>
            </LabeledExample>
        </ExampleGroup>
    ),
};

export const NestedOrdered: Story = {
    render: () => (
        <ExampleGroup>
            <LabeledExample label="nested ordered">
                <List ordered>
                    <ListItem>Choose a product</ListItem>
                    <ListItem>
                        Fill in the order form
                        <List ordered>
                            <ListItem>Enter your address</ListItem>
                            <ListItem>Pick a delivery date</ListItem>
                        </List>
                    </ListItem>
                    <ListItem>Receive the confirmation by e-mail</ListItem>
                </List>
            </LabeledExample>
        </ExampleGroup>
    ),
};

export const WithLink: Story = {
    render: () => (
        <ExampleGroup>
            <LabeledExample label="with link">
                <List>
                    <ListItem>Free delivery on every order</ListItem>
                    <ListItem>
                        Read the{' '}
                        <Link href="/" variant="link">
                            terms and conditions
                        </Link>{' '}
                        before ordering
                    </ListItem>
                </List>
            </LabeledExample>
        </ExampleGroup>
    ),
};
