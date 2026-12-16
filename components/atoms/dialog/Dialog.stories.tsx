import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Button } from '../button/Button';
import { List } from '../list/List';
import { ListItem } from '../list/list-item/ListItem';
import { Text } from '../text/Text';
import { Dialog } from './Dialog';

const meta = {
    title: 'Atoms/Dialog',
    component: Dialog,
    args: {
        size: 'md',
        trigger: <Button variant="secondary">Discard changes</Button>,
        title: 'Discard changes?',
        description: "Your changes haven't been saved. If you leave now, they're lost.",
    },
    argTypes: {
        trigger: { control: false },
        actions: { control: false },
        children: { control: false },
    },
    parameters: {
        /**
         * An open dialog covers the page it renders on, so on the docs page each
         * story gets its own frame.
         */
        docs: { story: { inline: false, iframeHeight: 420 } },
    },
} satisfies Meta<typeof Dialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Closed: Story = {
    render: args => (
        <>
            <StoryExplanation>
                Press the button to open the dialog. It closes with Escape, its close button or a click on the backdrop,
                and focus returns to the button.
            </StoryExplanation>
            <Dialog {...args} />
        </>
    ),
};

function OpenWithActionsExample() {
    const [open, setOpen] = useState(true);

    return (
        <Dialog
            open={open}
            onOpenChange={setOpen}
            trigger={<Button variant="secondary">Discard changes</Button>}
            title="Discard changes?"
            description="Your changes haven't been saved. If you leave now, they're lost."
            actions={
                <>
                    <Button variant="secondary" onClick={() => setOpen(false)}>
                        Cancel
                    </Button>
                    <Button onClick={() => setOpen(false)}>Discard</Button>
                </>
            }
        />
    );
}

export const OpenWithActions: Story = {
    render: () => <OpenWithActionsExample />,
};

export const Sizes: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Pick a size in the toolbar&apos;s viewport menu and open both dialogs. A dialog is the screen width
                minus a gap on each side, up to a maximum: size md up to 28rem, and 34rem from Desktop (1200px); size lg
                up to 40rem, and 48rem from Desktop. On Phone both fill the screen.
            </StoryExplanation>
            <ExampleGroup>
                <Dialog
                    trigger={<Button variant="secondary">Open size md</Button>}
                    title="Discard changes?"
                    description="Your changes haven't been saved. If you leave now, they're lost."
                />
                <Dialog
                    size="lg"
                    trigger={<Button variant="secondary">Open size lg</Button>}
                    title="What happens next?"
                    description="Your request is in. Here's how it continues."
                >
                    <List ordered>
                        <ListItem>We check your request within one working day.</ListItem>
                        <ListItem>You get a confirmation by email.</ListItem>
                        <ListItem>We call you to go over the details.</ListItem>
                    </List>
                </Dialog>
            </ExampleGroup>
        </>
    ),
};

export const WithChildren: Story = {
    render: () => (
        <>
            <StoryExplanation>
                The description is one short sentence, read out with the title when the dialog opens. Anything more,
                like paragraphs or a list, goes in as children: it&apos;s rendered as given, below the description.
            </StoryExplanation>
            <Dialog
                defaultOpen
                trigger={<Button variant="secondary">View the steps</Button>}
                title="What happens next?"
                description="Your request is in. Here's how it continues."
            >
                <List ordered>
                    <ListItem>We check your request within one working day.</ListItem>
                    <ListItem>You get a confirmation by email.</ListItem>
                    <ListItem>We call you to go over the details.</ListItem>
                </List>
                <Text>You can change your request until we call you.</Text>
            </Dialog>
        </>
    ),
};

function LongContentExample() {
    const [open, setOpen] = useState(true);

    return (
        <Dialog
            open={open}
            onOpenChange={setOpen}
            trigger={<Button variant="secondary">Read the terms</Button>}
            title="Terms of service"
            description="Please read these terms before you place your order."
            actions={
                <>
                    <Button variant="secondary" onClick={() => setOpen(false)}>
                        Decline
                    </Button>
                    <Button onClick={() => setOpen(false)}>Accept</Button>
                </>
            }
        >
            <Text>These terms apply to every order you place with us. By placing an order, you agree to them.</Text>
            <Text>
                An order is final once we confirm it by email. Until then, you can change or cancel it free of charge.
            </Text>
            <Text>
                Prices include VAT. Delivery costs are shown before you confirm your order and depend on where we
                deliver.
            </Text>
            <Text>
                We deliver on the date you choose. If we can&apos;t make that date, we let you know as soon as possible
                and agree on a new one with you.
            </Text>
            <Text>
                You pay the full amount when you place your order. We accept the payment methods shown at checkout.
            </Text>
            <Text>
                If something arrives damaged, report it within two days of delivery. We repair or replace it at no cost
                to you.
            </Text>
            <Text>
                You can cancel up to fourteen days before the delivery date and get your money back. After that, we
                charge half the amount.
            </Text>
            <Text>
                We only use your details to handle your order. We never share them with third parties without your
                permission.
            </Text>
            <Text>
                We keep your order details for as long as the law requires. After that, we delete them or make them
                anonymous.
            </Text>
            <Text>
                You can ask us at any time which details we keep about you. We answer within one month of your request.
            </Text>
            <Text>
                If a product doesn&apos;t match its description, you can return it within thirty days. We refund the
                full amount, including the delivery costs.
            </Text>
            <Text>
                Returns must be in their original packaging and unused. We check every return before we refund it.
            </Text>
            <Text>
                We refund you with the payment method you used for your order, within fourteen days after we receive
                your return.
            </Text>
            <Text>
                Our liability is limited to the amount you paid for your order, unless the damage is caused on purpose
                or through gross negligence.
            </Text>
            <Text>
                We aren&apos;t liable for delays caused by events outside our control, such as extreme weather, strikes
                or disruptions at our suppliers.
            </Text>
            <Text>
                Have a complaint? Let us know by email. We confirm that we received it within two working days and aim
                to solve it within two weeks.
            </Text>
            <Text>
                If we can&apos;t solve your complaint together, you can take it to the independent dispute committee for
                consumer purchases.
            </Text>
            <Text>
                We may change these terms. The terms that apply to your order are the ones that were valid when you
                placed it.
            </Text>
            <Text>
                If a part of these terms turns out to be invalid, the rest of the terms still apply. We replace the
                invalid part with a rule that comes as close as possible.
            </Text>
            <Text>
                These terms are governed by the law of the country we&apos;re based in. Any dispute goes to the
                competent court in our district.
            </Text>
        </Dialog>
    );
}

export const LongContent: Story = {
    render: () => (
        <>
            <StoryExplanation>
                A dialog taller than the screen scrolls as a whole: title, content and actions. It stays within the
                screen, with a gap above and below, and opens at the top: focus starts on the dialog itself instead of
                on its first control, so Tab reaches the controls. Pick a size in the toolbar&apos;s viewport menu: from
                Phone to Desktop, scroll the dialog to reach its actions, and a scroll past its end doesn&apos;t move
                the page behind it.
            </StoryExplanation>
            <LongContentExample />
        </>
    ),
};
