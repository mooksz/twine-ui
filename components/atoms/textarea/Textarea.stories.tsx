import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { InvalidField } from '@/.storybook/components/invalid-field/InvalidField';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { PSEUDO_STATE_PARAMETERS } from '@/.storybook/consts/pseudo-state-parameters';
import { withFormControlWrapper } from '@/.storybook/decorators/with-form-control-wrapper';
import { Textarea } from './Textarea';

const MESSAGE = 'I have a question about my order from last week. Could you call me back?';

const meta = {
    title: 'Atoms/Textarea',
    component: Textarea,
    args: {
        'aria-label': 'Message',
        placeholder: 'Type your message',
    },
} satisfies Meta<typeof Textarea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
    decorators: [withFormControlWrapper],
};

export const States: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => (
        <ExampleGroup>
            <LabeledExample label="default (placeholder)" formControl>
                <Textarea aria-label="Message" placeholder="Type your message" />
            </LabeledExample>
            <LabeledExample label="focus" formControl>
                <Textarea aria-label="Message" placeholder="Type your message" data-state="focus" />
            </LabeledExample>
            <LabeledExample label="filled" formControl>
                <Textarea aria-label="Message" defaultValue={MESSAGE} />
            </LabeledExample>
            <LabeledExample label="disabled" formControl>
                <Textarea aria-label="Message" defaultValue={MESSAGE} disabled />
            </LabeledExample>
            <LabeledExample label="read-only" formControl>
                <Textarea aria-label="Message" defaultValue={MESSAGE} readOnly />
            </LabeledExample>
            <LabeledExample label="invalid" formControl>
                <InvalidField>
                    <Textarea aria-label="Message" defaultValue="Hi" />
                </InvalidField>
            </LabeledExample>
        </ExampleGroup>
    ),
};

export const MaxLength: Story = {
    render: () => (
        <>
            <StoryExplanation>
                The visitor can type or paste past maxLength: nothing is cut off, and the count shows the real length,
                in red. The red count is only a hint: the message comes from the app&apos;s own validation, through
                FormField&apos;s error. The text of a disabled or read-only one can&apos;t change, so its count is
                dimmed and never red.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="with maxLength" formControl>
                    <Textarea aria-label="Message" maxLength={500} defaultValue={MESSAGE} />
                </LabeledExample>
                <LabeledExample label="with trailing text" formControl>
                    <Textarea
                        aria-label="Message"
                        maxLength={500}
                        defaultValue={MESSAGE}
                        characterCountTrailingText="characters"
                    />
                </LabeledExample>
                <LabeledExample label="count hidden" formControl>
                    <Textarea aria-label="Message" maxLength={500} defaultValue={MESSAGE} hideCharacterCount />
                </LabeledExample>
                <LabeledExample label="past maxLength" formControl>
                    <Textarea aria-label="Message" maxLength={50} defaultValue={MESSAGE} />
                </LabeledExample>
                <LabeledExample label="disabled" formControl>
                    <Textarea aria-label="Message" maxLength={50} defaultValue={MESSAGE} disabled />
                </LabeledExample>
                <LabeledExample label="read-only" formControl>
                    <Textarea aria-label="Message" maxLength={50} defaultValue={MESSAGE} readOnly />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};
