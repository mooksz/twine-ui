import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { useToast, type ShowToastOptions } from '@/hooks/use-toast/use-toast';
import { Button } from '../button/Button';
import { ToastProvider } from './ToastProvider';

type ShowToastButtonProps = {
    label: string;
    toast: ShowToastOptions;
};

function ShowToastButton(props: Readonly<ShowToastButtonProps>) {
    const { label, toast } = props;
    const { showToast } = useToast();

    return <Button onClick={() => showToast(toast)}>{label}</Button>;
}

function ShowNumberedToastButton() {
    const { showToast } = useToast();
    const [count, setCount] = useState(0);

    function onClickShowToastButton() {
        const toastNumber = count + 1;

        setCount(toastNumber);
        showToast({ type: 'success', title: `Toast ${toastNumber}` });
    }

    return <Button onClick={onClickShowToastButton}>Show a toast</Button>;
}

const meta = {
    title: 'Atoms/Toast',
    component: ToastProvider,
    args: {
        children: (
            <ShowToastButton
                label="Show a toast"
                toast={{ type: 'success', title: 'Message sent', description: "We'll reply within two working days." }}
            />
        ),
    },
    argTypes: {
        children: { control: false },
    },
} satisfies Meta<typeof ToastProvider>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Types: Story = {
    render: () => (
        <ToastProvider>
            <StoryExplanation>
                Press a button to show its toast in the bottom right corner. It closes itself after five seconds, or
                with its close button.
            </StoryExplanation>
            <ExampleGroup>
                <ShowToastButton
                    label="Show info toast"
                    toast={{
                        type: 'info',
                        title: 'Delivery time',
                        description: 'We deliver between 10:00 and 14:00 on the day of your order.',
                    }}
                />
                <ShowToastButton
                    label="Show warning toast"
                    toast={{
                        type: 'warning',
                        title: 'Almost sold out',
                        description: 'Only one item is still available on this date.',
                    }}
                />
                <ShowToastButton
                    label="Show success toast"
                    toast={{
                        type: 'success',
                        title: 'Message sent',
                        description: "We'll reply within two working days.",
                    }}
                />
                <ShowToastButton
                    label="Show error toast"
                    toast={{
                        type: 'error',
                        title: 'Sending failed',
                        description: 'Check your connection and try again.',
                    }}
                />
                <ShowToastButton label="Show toast without description" toast={{ type: 'success', title: 'Saved' }} />
            </ExampleGroup>
        </ToastProvider>
    ),
};

export const Responsive: Story = {
    render: () => (
        <ToastProvider>
            <StoryExplanation>
                Pick a size in the toolbar&apos;s viewport menu and press both buttons. A toast is as wide as its
                content, up to a maximum: on Phone and Phablet the screen width minus a gap on each side, from Tablet
                (768px) 28rem, and from Desktop (1200px) 36rem. The short toast stays narrow at every size.
            </StoryExplanation>
            <ExampleGroup>
                <ShowToastButton label="Show short toast" toast={{ type: 'success', title: 'Saved' }} />
                <ShowToastButton
                    label="Show long toast"
                    toast={{
                        type: 'error',
                        title: 'Sending failed',
                        description:
                            "Your message wasn't sent. Check your connection and try again, or call us if it keeps happening.",
                    }}
                />
            </ExampleGroup>
        </ToastProvider>
    ),
};

export const Limit: Story = {
    render: () => (
        <ToastProvider limit={2}>
            <StoryExplanation>
                This ToastProvider shows at most two toasts. Press the button three times quickly: toast 3 hides toast
                1, which comes back when a newer toast closes.
            </StoryExplanation>
            <ShowNumberedToastButton />
        </ToastProvider>
    ),
};
