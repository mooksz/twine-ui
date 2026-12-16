import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Button } from '@/components/atoms/button/Button';
import { Chevron } from './Chevron';

const ORIENTATIONS = ['up', 'right', 'down', 'left'] as const;

const meta = {
    title: 'Internals/Chevron',
    component: Chevron,
    args: {
        orientation: 'down',
    },
} satisfies Meta<typeof Chevron>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Orientations: Story = {
    render: () => (
        <ExampleGroup>
            {ORIENTATIONS.map(orientation => (
                <LabeledExample key={orientation} label={orientation}>
                    <Chevron orientation={orientation} />
                </LabeledExample>
            ))}
        </ExampleGroup>
    ),
};

function TurningExample() {
    const [open, setOpen] = useState(false);

    return (
        <ExampleGroup>
            <Button variant="secondary" onClick={() => setOpen(!open)}>
                {open ? 'Close' : 'Open'}
            </Button>
            <Chevron orientation={open ? 'up' : 'down'} />
        </ExampleGroup>
    );
}

export const Turning: Story = {
    render: () => (
        <>
            <StoryExplanation>
                A change of orientation turns the same icon, so it animates instead of jumping. With reduced motion it
                jumps.
            </StoryExplanation>
            <TurningExample />
        </>
    ),
};
