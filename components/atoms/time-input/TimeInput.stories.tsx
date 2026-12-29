import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { FormControlWrapper } from '@/.storybook/components/form-control-wrapper/FormControlWrapper';
import { ForcedStateWrapper } from '@/.storybook/components/forced-state-wrapper/ForcedStateWrapper';
import { InvalidField } from '@/.storybook/components/invalid-field/InvalidField';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { withFormControlWrapper } from '@/.storybook/decorators/with-form-control-wrapper';
import { TimeInput } from './TimeInput';

const meta = {
    title: 'Atoms/TimeInput',
    component: TimeInput,
    args: {
        'aria-label': 'Time',
        placeholder: 'Choose a time',
        min: '09:00',
        max: '23:00',
        step: 30,
    },
    parameters: {
        /**
         * An open popup renders in a portal on the page, so on the docs page each
         * story but States gets its own frame, or the popups would pile up over each
         * other.
         */
        docs: { story: { inline: false, iframeHeight: 420 } },
    },
} satisfies Meta<typeof TimeInput>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
    decorators: [withFormControlWrapper],
};

export const States: Story = {
    parameters: {
        pseudo: { focusVisible: '[data-state="focus"] [role="combobox"]' },
        /**
         * The meta gives each story its own frame, but this one stays on the page:
         * in a frame, its forced hover and focus make the whole docs page reload over and over.
         */
        docs: { story: { inline: true } },
    },
    render: () => (
        <ExampleGroup>
            <LabeledExample label="default (placeholder)" formControl>
                <TimeInput aria-label="Time" placeholder="Choose a time" />
            </LabeledExample>
            <LabeledExample label="focus" formControl>
                <ForcedStateWrapper state="focus">
                    <TimeInput aria-label="Time" placeholder="Choose a time" />
                </ForcedStateWrapper>
            </LabeledExample>
            <LabeledExample label="filled" formControl>
                <TimeInput aria-label="Time" defaultValue="19:30" />
            </LabeledExample>
            <LabeledExample label="disabled" formControl>
                <TimeInput aria-label="Time" defaultValue="19:30" disabled />
            </LabeledExample>
            <LabeledExample label="read-only" formControl>
                <TimeInput aria-label="Time" defaultValue="19:30" readOnly />
            </LabeledExample>
            <LabeledExample label="invalid" formControl>
                <InvalidField>
                    <TimeInput aria-label="Time" placeholder="Choose a time" />
                </InvalidField>
            </LabeledExample>
        </ExampleGroup>
    ),
};

export const Multiple: Story = {
    render: () => (
        <>
            <StoryExplanation>
                With multiple, more than one time can be chosen. The trigger lists them.
            </StoryExplanation>
            <FormControlWrapper>
                <TimeInput aria-label="Time" multiple placeholder="Choose times" defaultValue={['09:00', '10:30']} />
            </FormControlWrapper>
        </>
    ),
};

export const MultipleWithCount: Story = {
    render: () => (
        <>
            <StoryExplanation>
                showCount shows how many times are chosen instead of the list. countLabel replaces the dictionary&apos;s
                text, like the second one.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="showCount" formControl>
                    <TimeInput
                        aria-label="Time"
                        multiple
                        showCount
                        placeholder="Choose times"
                        defaultValue={['09:00', '10:30']}
                    />
                </LabeledExample>
                <LabeledExample label="countLabel" formControl>
                    <TimeInput
                        aria-label="Time"
                        multiple
                        showCount
                        countLabel={({ count }) => `${count} ${count === 1 ? 'slot' : 'slots'}`}
                        placeholder="Choose times"
                        defaultValue={['09:00', '10:30']}
                    />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};

export const MinMaxAndStep: Story = {
    render: args => (
        <>
            <StoryExplanation>
                min, max and step (in minutes) build the times to pick from: here every 90 minutes from 09:00 up to and
                including 15:00.
            </StoryExplanation>
            <FormControlWrapper>
                <TimeInput {...args} />
            </FormControlWrapper>
        </>
    ),
    args: {
        min: '09:00',
        max: '15:00',
        step: 90,
        defaultOpen: true,
    },
};
