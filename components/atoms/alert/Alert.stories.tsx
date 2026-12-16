import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Alert } from './Alert';
import { Link } from '../link/Link';
import { Text } from '../text/Text';

const TYPE_EXAMPLES = [
    {
        type: 'info',
        title: 'Delivery time',
        description: 'We deliver between 10:00 and 14:00 on the day of your order.',
    },
    {
        type: 'warning',
        title: 'No stairs',
        description: "This item can't be carried up stairs. Make sure there's step-free access or a lift.",
    },
    {
        type: 'success',
        title: 'Order confirmed',
        description: "Your order is confirmed. You'll get a confirmation email within a few minutes.",
    },
    {
        type: 'error',
        title: 'Unavailable',
        description: 'This date is no longer available for the chosen item.',
    },
] as const;

const meta = {
    title: 'Atoms/Alert',
    component: Alert,
    args: {
        type: 'info',
        title: 'Delivery time',
        description: 'We deliver between 10:00 and 14:00 on the day of your order.',
    },
} satisfies Meta<typeof Alert>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Types: Story = {
    render: () => (
        <ExampleGroup layout="full-width">
            {TYPE_EXAMPLES.map(({ type, title, description }) => (
                <LabeledExample key={type} label={type}>
                    <Alert type={type} title={title} description={description} />
                </LabeledExample>
            ))}
        </ExampleGroup>
    ),
};

export const WithCloseButton: Story = {
    render: () => (
        <ExampleGroup layout="full-width">
            {TYPE_EXAMPLES.map(({ type, title, description }) => (
                <LabeledExample key={type} label={type}>
                    <Alert type={type} title={title} onClose={() => {}} description={description} />
                </LabeledExample>
            ))}
        </ExampleGroup>
    ),
};

export const WithChildren: Story = {
    render: () => (
        <>
            <StoryExplanation>
                The description prop is inline content, a muted Text around a sentence with a link or bold text in it.
                For more than one paragraph, pass your own markup as children instead: it&apos;s rendered as given.
            </StoryExplanation>
            <Alert type="warning" title="No stairs">
                <Text muted>This item can&apos;t be carried up stairs.</Text>
                <Text muted>
                    Make sure there&apos;s step-free access or a lift on the day of delivery. Read more in our{' '}
                    <Link href="/" variant="inline-link">
                        delivery terms
                    </Link>
                    .
                </Text>
            </Alert>
        </>
    ),
};
