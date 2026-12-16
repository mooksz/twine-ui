import type { Meta, StoryObj } from '@storybook/nextjs';
import { Clock, Mail, MessageCircle, Phone, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Column } from '@/components/atoms/grid/column/Column';
import { Row } from '@/components/atoms/grid/row/Row';
import { FeatureCard } from './FeatureCard';

const meta = {
    title: 'Atoms/FeatureCard',
    component: FeatureCard,
    args: {
        icon: Mail,
        title: 'Email',
        headingLevel: 3,
        highlight: 'hello@example.com',
        text: 'For detailed questions or a custom quote. We usually reply within one working day.',
        href: 'mailto:hello@example.com',
        actionLabel: 'Email us',
        actionVariant: 'secondary',
        actionIcon: <Mail />,
    },
    argTypes: {
        icon: { control: false },
        actionIcon: { control: false },
        render: { control: false },
    },
} satisfies Meta<typeof FeatureCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const ContactCards: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Cards with a primary and a secondary action. The texts differ in length, but the actions line up at the
                bottom of the row. Pick a size in the toolbar&apos;s viewport menu: Phone and Phablet stack the cards,
                Tablet to Desktop put them side by side.
            </StoryExplanation>
            <Row>
                <Column spanTablet={4}>
                    <FeatureCard
                        icon={MessageCircle}
                        title="Chat"
                        headingLevel={3}
                        highlight="+1 555 0100"
                        text="The fastest answer. Send us a message and we usually reply within a few hours."
                        href="sms:+15550100"
                        actionLabel="Send a message"
                        actionIcon={<MessageCircle />}
                    />
                </Column>
                <Column spanTablet={4}>
                    <FeatureCard
                        icon={Mail}
                        title="Email"
                        headingLevel={3}
                        highlight="hello@example.com"
                        text="For detailed questions or a custom quote. We usually reply within one working day."
                        href="mailto:hello@example.com"
                        actionLabel="Email us"
                        actionVariant="secondary"
                        actionIcon={<Mail />}
                    />
                </Column>
                <Column spanTablet={4}>
                    <FeatureCard
                        icon={Phone}
                        title="Phone"
                        headingLevel={3}
                        highlight="+1 555 0199"
                        text="Rather call? We're here on weekdays from 9:00 to 17:00."
                        href="tel:+15550199"
                        actionLabel="Call us"
                        actionVariant="secondary"
                        actionIcon={<Phone />}
                    />
                </Column>
            </Row>
        </>
    ),
};

export const Features: Story = {
    render: () => (
        <Row>
            <Column spanTablet={6} spanLaptop={3}>
                <FeatureCard
                    icon={Truck}
                    title="Free delivery"
                    headingLevel={3}
                    text="We deliver every order to your door, at no extra cost."
                />
            </Column>
            <Column spanTablet={6} spanLaptop={3}>
                <FeatureCard
                    icon={RotateCcw}
                    title="Free returns"
                    headingLevel={3}
                    text="Changed your mind? Send it back within 30 days."
                />
            </Column>
            <Column spanTablet={6} spanLaptop={3}>
                <FeatureCard
                    icon={ShieldCheck}
                    title="Two-year warranty"
                    headingLevel={3}
                    text="Every product is covered for two years."
                />
            </Column>
            <Column spanTablet={6} spanLaptop={3}>
                <FeatureCard
                    icon={Clock}
                    title="Available 24 hours"
                    headingLevel={3}
                    text="Order whenever suits you, day or night."
                />
            </Column>
        </Row>
    ),
};

export const Steps: Story = {
    render: () => (
        <Row>
            <Column spanTablet={4}>
                <FeatureCard
                    step={1}
                    title="Place your order"
                    headingLevel={3}
                    text="Choose what you need and check out in a few steps."
                />
            </Column>
            <Column spanTablet={4}>
                <FeatureCard
                    step={2}
                    title="Shipping"
                    headingLevel={3}
                    text="We pack your order and send you a tracking link."
                />
            </Column>
            <Column spanTablet={4}>
                <FeatureCard
                    step={3}
                    title="Delivery"
                    headingLevel={3}
                    text="Your order arrives at your door within three working days."
                />
            </Column>
        </Row>
    ),
};
