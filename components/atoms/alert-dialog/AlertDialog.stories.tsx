import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Alert } from '../alert/Alert';
import { Button } from '../button/Button';
import { Checkbox } from '../checkbox/Checkbox';
import { Link } from '../link/Link';
import { Text } from '../text/Text';
import { AlertDialog } from './AlertDialog';

const meta = {
    title: 'Atoms/AlertDialog',
    component: AlertDialog,
    args: {
        size: 'md',
        trigger: <Button variant="destructive">Delete account</Button>,
        type: 'error',
        title: 'Delete your account?',
        description: "All your data is removed for good. This can't be undone.",
        cancelLabel: 'Go back',
        confirmLabel: 'Delete account',
        onConfirm: () => {},
    },
    argTypes: {
        trigger: { control: false },
    },
    parameters: {
        /**
         * An open dialog covers the page it renders on, so on the docs page each
         * story gets its own frame.
         */
        docs: { story: { inline: false, iframeHeight: 420 } },
    },
} satisfies Meta<typeof AlertDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

function wait(milliseconds: number) {
    return new Promise<void>(resolve => setTimeout(resolve, milliseconds));
}

async function failAfter(milliseconds: number) {
    await wait(milliseconds);
    throw new Error("The server didn't respond. Try again.");
}

export const Warning: Story = {
    render: () => (
        <>
            <StoryExplanation>
                A decision that needs an answer. There&apos;s no close button and a click on the backdrop does nothing:
                you choose an action. Escape counts as cancel, and focus starts on cancel, the safe choice. Confirm
                closes the dialog right away when onConfirm returns nothing.
            </StoryExplanation>
            <AlertDialog
                defaultOpen
                trigger={<Button variant="secondary">Change plan</Button>}
                type="warning"
                title="Change your plan?"
                description="Some of your add-ons don't work with the new plan. We'll remove them from your order."
                cancelLabel="Cancel"
                confirmLabel="Change plan"
                onConfirm={() => {}}
            />
        </>
    ),
};

export const Destructive: Story = {
    render: () => (
        <>
            <StoryExplanation>
                For a step that can&apos;t be undone, the confirm button is destructive.
            </StoryExplanation>
            <AlertDialog
                defaultOpen
                trigger={<Button variant="destructive">Delete account</Button>}
                type="error"
                title="Delete your account?"
                description="All your data is removed for good. This can't be undone."
                cancelLabel="Go back"
                confirmLabel="Delete account"
                onConfirm={() => {}}
            />
        </>
    ),
};

export const Async: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Press the confirm button: onConfirm returns a Promise that resolves after two seconds. Meanwhile the
                confirm button loads and shows confirmLoadingLabel, cancel is disabled and Escape does nothing. The
                dialog closes itself once the Promise resolves.
            </StoryExplanation>
            <AlertDialog
                defaultOpen
                trigger={<Button variant="destructive">Delete account</Button>}
                type="error"
                title="Delete your account?"
                description="All your data is removed for good. This can't be undone."
                cancelLabel="Go back"
                confirmLabel="Delete account"
                confirmLoadingLabel="Deleting account…"
                onConfirm={() => wait(2000)}
            />
        </>
    ),
};

function FailedConfirmExample() {
    const [errorMessage, setErrorMessage] = useState<string>();

    async function onConfirmAlertDialog() {
        setErrorMessage(undefined);

        try {
            await failAfter(2000);
        } catch (error) {
            if (error instanceof Error) setErrorMessage(error.message);

            return false;
        }
    }

    return (
        <AlertDialog
            defaultOpen
            trigger={<Button variant="destructive">Delete account</Button>}
            type="error"
            title="Delete your account?"
            description="All your data is removed for good. This can't be undone."
            cancelLabel="Go back"
            confirmLabel="Delete account"
            confirmLoadingLabel="Deleting account…"
            onConfirm={onConfirmAlertDialog}
        >
            {errorMessage && <Alert type="error" title="Your account wasn't deleted" description={errorMessage} />}
        </AlertDialog>
    );
}

export const FailedConfirm: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Press the confirm button: the request fails after two seconds, and the dialog stays open and stops
                loading. The dialog shows no error itself: onConfirm catches the error, stores it, shows it in the
                children as an Alert and returns false to keep the dialog open. An error onConfirm doesn&apos;t catch
                keeps the dialog open too, and shows up in the console.
            </StoryExplanation>
            <FailedConfirmExample />
        </>
    ),
};

function ControlledExample() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button variant="secondary" onClick={() => setOpen(true)}>
                Open from code
            </Button>
            <AlertDialog
                open={open}
                onOpenChange={setOpen}
                type="warning"
                title="Change your plan?"
                description="Some of your add-ons don't work with the new plan. We'll remove them from your order."
                cancelLabel="Cancel"
                confirmLabel="Change plan"
                onConfirm={() => {}}
            />
        </>
    );
}

export const Controlled: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Without a trigger, the consumer opens the dialog through open: here a button outside the dialog sets it.
                Confirm, cancel and Escape close it through onOpenChange, the same as an uncontrolled dialog.
            </StoryExplanation>
            <ControlledExample />
        </>
    ),
};

export const ConfirmLoading: Story = {
    render: () => (
        <AlertDialog
            open
            type="warning"
            title="Controlled loading example"
            cancelLabel="Cancel"
            confirmLabel="Change plan"
            confirmLoading
            confirmLoadingLabel="Loading..."
            onConfirm={() => {}}
        >
            <StoryExplanation>
                confirmLoading is for work outside onConfirm, set by the consumer. While it&apos;s true the confirm
                button loads and shows confirmLoadingLabel, cancel is disabled and Escape does nothing.
            </StoryExplanation>
        </AlertDialog>
    ),
};

function ConfirmDisabledExample() {
    const [understood, setUnderstood] = useState(false);

    return (
        <AlertDialog
            defaultOpen
            trigger={<Button variant="destructive">Delete account</Button>}
            type="error"
            title="Delete your account?"
            description="All your data is removed for good. This can't be undone."
            cancelLabel="Go back"
            confirmLabel="Delete account"
            confirmDisabled={!understood}
            onConfirm={() => {}}
        >
            <Checkbox label="I understand this can't be undone" checked={understood} onCheckedChange={setUnderstood} />
        </AlertDialog>
    );
}

export const ConfirmDisabled: Story = {
    render: () => (
        <>
            <StoryExplanation>
                confirmDisabled keeps the confirm button disabled until the consumer allows it: here until the checkbox
                is checked.
            </StoryExplanation>
            <ConfirmDisabledExample />
        </>
    ),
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
                <AlertDialog
                    trigger={<Button variant="secondary">Open size md</Button>}
                    type="warning"
                    title="Change your plan?"
                    description="Some of your add-ons don't work with the new plan. We'll remove them from your order."
                    cancelLabel="Cancel"
                    confirmLabel="Change plan"
                    onConfirm={() => {}}
                />
                <AlertDialog
                    size="lg"
                    trigger={<Button variant="secondary">Open size lg</Button>}
                    type="warning"
                    title="Change your plan?"
                    description="Some of your add-ons don't work with the new plan. We'll remove them from your order."
                    cancelLabel="Cancel"
                    confirmLabel="Change plan"
                    onConfirm={() => {}}
                />
            </ExampleGroup>
        </>
    ),
};

export const WithChildren: Story = {
    render: () => (
        <>
            <StoryExplanation>
                The description is one short sentence, read out with the title when the dialog opens. Anything more,
                like a paragraph with a link, goes in as children, below the description. Focus still starts on cancel,
                not on the link.
            </StoryExplanation>
            <AlertDialog
                defaultOpen
                trigger={<Button variant="secondary">Change plan</Button>}
                type="warning"
                title="Change your plan?"
                description="Some of your add-ons don't work with the new plan."
                cancelLabel="Cancel"
                confirmLabel="Change plan"
                onConfirm={() => {}}
            >
                <Text>
                    We&apos;ll remove them from your order. Read what changes in our{' '}
                    <Link href="/" variant="inline-link">
                        plan overview
                    </Link>
                    .
                </Text>
            </AlertDialog>
        </>
    ),
};

export const LongContent: Story = {
    render: () => (
        <>
            <StoryExplanation>
                An alert dialog taller than the screen scrolls as a whole: title, content and actions. It stays within
                the screen, with a gap above and below, and opens at the top: focus starts on the dialog itself instead
                of on cancel, so Tab reaches the actions. Pick a size in the toolbar&apos;s viewport menu: from Phone to
                Desktop, scroll the dialog to reach its actions, and a scroll past its end doesn&apos;t move the page
                behind it.
            </StoryExplanation>
            <AlertDialog
                defaultOpen
                trigger={<Button variant="destructive">Delete account</Button>}
                type="error"
                title="Delete your account?"
                description="Read what happens to your data before you go on."
                cancelLabel="Go back"
                confirmLabel="Delete account"
                onConfirm={() => {}}
            >
                <Text>Deleting your account removes your profile, your saved addresses and your order history.</Text>
                <Text>
                    Orders that are still on their way are delivered as planned. After that, you can no longer track
                    them.
                </Text>
                <Text>
                    Your invoices stay available on request for seven years, because the law requires us to keep them.
                </Text>
                <Text>Gift cards and credit on your account are lost. Use them before you delete your account.</Text>
                <Text>Reviews you wrote stay on the site, but without your name.</Text>
                <Text>You stop getting our newsletter and any other emails from us within two days.</Text>
                <Text>
                    If you change your mind, you can create a new account at any time, but your old details are gone.
                </Text>
                <Text>Deleting your account can take up to 30 days to complete in all our systems.</Text>
                <Text>
                    Subscriptions linked to your account stop at the end of their current period. You aren&apos;t
                    charged again after that.
                </Text>
                <Text>
                    Orders you placed but haven&apos;t paid yet are cancelled. Any amount you already paid for them is
                    refunded within fourteen days.
                </Text>
                <Text>
                    Returns that are still being handled are finished first. We refund them to the payment method you
                    used for the order.
                </Text>
                <Text>
                    Wishlists and saved shopping carts are deleted. Shared wishlists stop working for everyone you
                    shared them with.
                </Text>
                <Text>
                    Loyalty points you collected can&apos;t be transferred or paid out. They expire the moment you
                    delete your account.
                </Text>
                <Text>
                    Accounts you linked, such as social logins, are disconnected. You can no longer use them to sign in
                    here.
                </Text>
                <Text>
                    Questions you asked our customer service stay in our records for one year, without your name, so we
                    can improve our service.
                </Text>
                <Text>
                    Want a copy of your data first? Download it from your account settings before you continue. Once
                    your account is gone, we can&apos;t send it to you.
                </Text>
                <Text>
                    We send one last email to confirm that your account is deleted. You don&apos;t need to reply to it.
                </Text>
                <Text>Still not sure? Close this dialog and contact customer service. We&apos;re happy to help.</Text>
            </AlertDialog>
        </>
    ),
};
