import { ToggleGroup } from '@base-ui/react/toggle-group';
import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { InteractionStateExamples } from '@/.storybook/components/interaction-state-examples/InteractionStateExamples';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { PSEUDO_STATE_PARAMETERS } from '@/.storybook/consts/pseudo-state-parameters';
import { Pill } from './Pill';

const LABEL = 'Outdoor';

const meta = {
    title: 'Atoms/Pill',
    component: Pill,
    args: {
        children: LABEL,
    },
} satisfies Meta<typeof Pill>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Off: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => (
        <ExampleGroup>
            <InteractionStateExamples
                renderExample={state => (
                    <Pill data-state={state} disabled={state === 'disabled'}>
                        {LABEL}
                    </Pill>
                )}
            />
        </ExampleGroup>
    ),
};

export const On: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => (
        <ExampleGroup>
            <InteractionStateExamples
                renderExample={state => (
                    <Pill defaultPressed data-state={state} disabled={state === 'disabled'}>
                        {LABEL}
                    </Pill>
                )}
            />
        </ExampleGroup>
    ),
};

export const InToggleGroup: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Pills in a Base UI ToggleGroup with multiple share one value: each pill adds its own value to the
                group&apos;s list while it&apos;s on.
            </StoryExplanation>
            <ToggleGroup multiple defaultValue={['indoor']}>
                <ExampleGroup>
                    <Pill value="indoor">Indoor</Pill>
                    <Pill value="outdoor">Outdoor</Pill>
                    <Pill value="evening">Evening</Pill>
                    <Pill value="weekend">Weekend</Pill>
                </ExampleGroup>
            </ToggleGroup>
        </>
    ),
};
