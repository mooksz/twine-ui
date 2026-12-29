import type { Meta, StoryObj } from '@storybook/nextjs';
import { Tag } from 'lucide-react';
import { ForcedStateWrapper } from '@/.storybook/components/forced-state-wrapper/ForcedStateWrapper';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { InvalidField } from '@/.storybook/components/invalid-field/InvalidField';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { FormControlWrapper } from '@/.storybook/components/form-control-wrapper/FormControlWrapper';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { SELECT_TOPIC_OPTIONS } from '@/.storybook/consts/select-topic-options';
import { withFormControlWrapper } from '@/.storybook/decorators/with-form-control-wrapper';
import { Select } from './Select';

const SELECT_TOPIC_OPTIONS_WITH_DISABLED_OPTION = [
    ...SELECT_TOPIC_OPTIONS,
    { label: 'Other (unavailable)', value: 'other', disabled: true },
];

const GROUPED_TOPICS = [
    {
        label: 'Personal',
        options: [
            { label: 'General question', value: 'general-question' },
            { label: 'Order', value: 'order' },
            { label: 'Return', value: 'return' },
        ],
    },
    {
        label: 'Business',
        options: [
            { label: 'Quote', value: 'quote' },
            { label: 'Partnership', value: 'partnership' },
            { label: 'Press (unavailable)', value: 'press', disabled: true },
        ],
    },
];

const meta = {
    title: 'Atoms/Select',
    component: Select,
    args: {
        'aria-label': 'Topic',
        options: SELECT_TOPIC_OPTIONS_WITH_DISABLED_OPTION,
        placeholder: 'Choose a topic',
    },
    parameters: {
        /**
         * An open popup renders in a portal on the page, so on the docs page each
         * story but States gets its own frame, or the popups would pile up over each
         * other.
         */
        docs: { story: { inline: false, iframeHeight: 420 } },
    },
} satisfies Meta<typeof Select>;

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
                <Select
                    aria-label="Topic"
                    options={SELECT_TOPIC_OPTIONS_WITH_DISABLED_OPTION}
                    placeholder="Choose a topic"
                />
            </LabeledExample>
            <LabeledExample label="focus" formControl>
                <ForcedStateWrapper state="focus">
                    <Select
                        aria-label="Topic"
                        options={SELECT_TOPIC_OPTIONS_WITH_DISABLED_OPTION}
                        placeholder="Choose a topic"
                    />
                </ForcedStateWrapper>
            </LabeledExample>
            <LabeledExample label="filled" formControl>
                <Select
                    aria-label="Topic"
                    options={SELECT_TOPIC_OPTIONS_WITH_DISABLED_OPTION}
                    defaultValue="general-question"
                />
            </LabeledExample>
            <LabeledExample label="disabled" formControl>
                <Select
                    aria-label="Topic"
                    options={SELECT_TOPIC_OPTIONS_WITH_DISABLED_OPTION}
                    defaultValue="general-question"
                    disabled
                />
            </LabeledExample>
            <LabeledExample label="read-only" formControl>
                <Select
                    aria-label="Topic"
                    options={SELECT_TOPIC_OPTIONS_WITH_DISABLED_OPTION}
                    defaultValue="general-question"
                    readOnly
                />
            </LabeledExample>
            <LabeledExample label="invalid" formControl>
                <InvalidField>
                    <Select
                        aria-label="Topic"
                        options={SELECT_TOPIC_OPTIONS_WITH_DISABLED_OPTION}
                        placeholder="Choose a topic"
                    />
                </InvalidField>
            </LabeledExample>
        </ExampleGroup>
    ),
};

export const Open: Story = {
    decorators: [withFormControlWrapper],
    args: {
        defaultOpen: true,
    },
};

export const Grouped: Story = {
    decorators: [withFormControlWrapper],
    args: {
        options: GROUPED_TOPICS,
        defaultOpen: true,
    },
};

export const WithIcon: Story = {
    decorators: [withFormControlWrapper],
    argTypes: { icon: { control: false } },
    args: {
        icon: <Tag />,
    },
};

export const MultiSelect: Story = {
    decorators: [withFormControlWrapper],
    args: {
        multiple: true,
        defaultValue: ['general-question', 'partnership'],
        defaultOpen: true,
    },
};

export const MultiSelectWithCount: Story = {
    render: () => (
        <>
            <StoryExplanation>
                showCount shows how many options are chosen instead of the list. countLabel replaces the
                dictionary&apos;s text, like the second one.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="showCount" formControl>
                    <Select
                        aria-label="Topic"
                        multiple
                        showCount
                        options={SELECT_TOPIC_OPTIONS}
                        defaultValue={['general-question', 'partnership']}
                    />
                </LabeledExample>
                <LabeledExample label="countLabel" formControl>
                    <Select
                        aria-label="Topic"
                        multiple
                        showCount
                        countLabel={({ count }) => `${count} ${count === 1 ? 'topic' : 'topics'}`}
                        options={SELECT_TOPIC_OPTIONS}
                        defaultValue={['general-question', 'partnership']}
                    />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};

export const Clearable: Story = {
    render: () => (
        <>
            <StoryExplanation>
                A chosen option can always be emptied with the X. With clearable=&#123;false&#125;, like the second one,
                there&apos;s no X, and a multi-select keeps its last option. A disabled or read-only one, like the third
                and fourth, hides the X too.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="clearable" formControl>
                    <Select aria-label="Topic" options={SELECT_TOPIC_OPTIONS} defaultValue="general-question" />
                </LabeledExample>
                <LabeledExample label="clearable={false}" formControl>
                    <Select
                        aria-label="Topic"
                        options={SELECT_TOPIC_OPTIONS}
                        defaultValue="general-question"
                        clearable={false}
                    />
                </LabeledExample>
                <LabeledExample label="disabled" formControl>
                    <Select
                        aria-label="Topic"
                        options={SELECT_TOPIC_OPTIONS}
                        defaultValue="general-question"
                        disabled
                    />
                </LabeledExample>
                <LabeledExample label="read-only" formControl>
                    <Select
                        aria-label="Topic"
                        options={SELECT_TOPIC_OPTIONS}
                        defaultValue="general-question"
                        readOnly
                    />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};

export const DisabledOptions: Story = {
    render: args => (
        <>
            <StoryExplanation>
                Press was selected earlier, e.g. in a value from the server, and is no longer available. It stays
                selected and shows in the field, but the visitor can&apos;t deselect it: clicking it or pressing Enter
                on it does nothing. They can still pick General question next to it.
            </StoryExplanation>
            <FormControlWrapper>
                <Select {...args} />
            </FormControlWrapper>
        </>
    ),
    args: {
        options: [
            { label: 'General question', value: 'general-question' },
            { label: 'Other (unavailable)', value: 'other', disabled: true },
            { label: 'Press (unavailable)', value: 'press', disabled: true },
        ],
        multiple: true,
        defaultValue: ['press'],
        defaultOpen: true,
    },
};

export const Empty: Story = {
    render: args => (
        <>
            <StoryExplanation>
                With nothing to pick, the noOptionsText shows below an empty list. It isn&apos;t an option: the popup,
                which gets focus when the list opens, is named after it, so a screen reader reads it on opening.
            </StoryExplanation>
            <FormControlWrapper>
                <Select {...args} />
            </FormControlWrapper>
        </>
    ),
    args: {
        options: [],
        noOptionsText: 'No topics found',
        defaultOpen: true,
    },
};

export const EmptyGroups: Story = {
    render: args => (
        <>
            <StoryExplanation>
                Every group is empty, so there&apos;s nothing to pick: no group labels, just the noOptionsText.
            </StoryExplanation>
            <FormControlWrapper>
                <Select {...args} />
            </FormControlWrapper>
        </>
    ),
    args: {
        options: [
            { label: 'Personal', options: [] },
            { label: 'Business', options: [] },
        ],
        noOptionsText: 'No topics found',
        defaultOpen: true,
    },
};
