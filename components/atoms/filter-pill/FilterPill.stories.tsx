import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { InteractionStateExamples } from '@/.storybook/components/interaction-state-examples/InteractionStateExamples';
import { PSEUDO_STATE_PARAMETERS } from '@/.storybook/consts/pseudo-state-parameters';
import { FilterPill } from './FilterPill';

const LABEL = 'Outdoor';

const meta = {
    title: 'Atoms/FilterPill',
    component: FilterPill,
    args: {
        children: LABEL,
        count: 4,
    },
} satisfies Meta<typeof FilterPill>;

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
                    <FilterPill count={4} data-state={state} disabled={state === 'disabled'}>
                        {LABEL}
                    </FilterPill>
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
                    <FilterPill count={4} defaultPressed data-state={state} disabled={state === 'disabled'}>
                        {LABEL}
                    </FilterPill>
                )}
            />
        </ExampleGroup>
    ),
};

export const WithoutCount: Story = {
    render: () => (
        <ExampleGroup>
            <FilterPill>{LABEL}</FilterPill>
            <FilterPill defaultPressed>{LABEL}</FilterPill>
        </ExampleGroup>
    ),
};
