import type { Meta, StoryObj } from '@storybook/nextjs';
import { Clock, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Button } from '../button/Button';
import { IconChip } from './IconChip';

const meta = {
    title: 'Atoms/IconChip',
    component: IconChip,
    args: {
        icon: Truck,
    },
    argTypes: {
        icon: { control: false },
    },
} satisfies Meta<typeof IconChip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Features: Story = {
    render: () => (
        <ExampleGroup>
            <LabeledExample label="Secure payment">
                <IconChip icon={ShieldCheck} />
            </LabeledExample>
            <LabeledExample label="Free delivery">
                <IconChip icon={Truck} />
            </LabeledExample>
            <LabeledExample label="Free returns">
                <IconChip icon={RotateCcw} />
            </LabeledExample>
            <LabeledExample label="Support around the clock">
                <IconChip icon={Clock} />
            </LabeledExample>
        </ExampleGroup>
    ),
};

export const ComparedWithButtons: Story = {
    render: () => (
        <>
            <StoryExplanation>
                A Button is 1lh plus its padding and border tall (about 44px), with a 1em (16px) icon; an icon-only
                Button is the same height, square. An IconChip is 48px with a 22px icon and a larger radius, so it
                doesn&apos;t read as one of those buttons.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="button with text">
                    <Button variant="secondary" icon={<Truck />}>
                        Free delivery
                    </Button>
                </LabeledExample>
                <LabeledExample label="icon-only button">
                    <Button variant="secondary" icon={<Truck />} iconOnly aria-label="Free delivery" />
                </LabeledExample>
                <LabeledExample label="icon chip">
                    <IconChip icon={Truck} />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};
