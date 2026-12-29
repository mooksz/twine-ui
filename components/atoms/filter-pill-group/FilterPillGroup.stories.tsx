import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { FilterPill } from '@/components/atoms/filter-pill/FilterPill';
import { FilterPillGroup } from './FilterPillGroup';

const meta = {
    title: 'Atoms/FilterPillGroup',
    component: FilterPillGroup,
    args: {
        label: 'Filters',
        children: (
            <>
                <FilterPill value="indoor" count={4}>
                    Indoor
                </FilterPill>
                <FilterPill value="outdoor" count={3}>
                    Outdoor
                </FilterPill>
                <FilterPill value="evening" count={2}>
                    Evening
                </FilterPill>
                <FilterPill value="weekend" count={1}>
                    Weekend
                </FilterPill>
            </>
        ),
    },
    argTypes: {
        children: { control: false },
        countLabel: { control: false },
    },
} satisfies Meta<typeof FilterPillGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Selection: Story = {
    render: args => (
        <>
            <StoryExplanation>
                A row of FilterPills where several can be pressed at once. Nothing selected shows everything; selecting
                pills filters on any of them.
            </StoryExplanation>
            <ExampleGroup layout="stacked">
                <LabeledExample label="nothing selected">
                    <FilterPillGroup {...args} />
                </LabeledExample>
                <LabeledExample label="two selected">
                    <FilterPillGroup {...args} defaultValue={['indoor', 'outdoor']} />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};

export const CountLabel: Story = {
    render: args => (
        <>
            <StoryExplanation>
                A screen reader reads each count as text after the label. countLabel on the group names the counts of
                all its FilterPills, as a function of the count. A FilterPill&apos;s own countLabel wins over the
                group&apos;s: here Weekend reads &quot;Weekend, 1 venue&quot; and the others &quot;Indoor, 4
                locations&quot;.
            </StoryExplanation>
            <FilterPillGroup {...args} countLabel={({ count }) => `${count} locations`}>
                <FilterPill value="indoor" count={4}>
                    Indoor
                </FilterPill>
                <FilterPill value="outdoor" count={3}>
                    Outdoor
                </FilterPill>
                <FilterPill
                    value="weekend"
                    count={1}
                    countLabel={({ count }) => `${count} ${count === 1 ? 'venue' : 'venues'}`}
                >
                    Weekend
                </FilterPill>
            </FilterPillGroup>
        </>
    ),
};
