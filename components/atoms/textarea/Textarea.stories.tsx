import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { InvalidField } from '@/.storybook/components/invalid-field/InvalidField';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { PSEUDO_STATE_PARAMETERS } from '@/.storybook/consts/pseudo-state-parameters';
import { withFormControlWrapper } from '@/.storybook/decorators/with-form-control-wrapper';
import { Button } from '../button/Button';
import { Form } from '../form/Form';
import { FormField } from '../form-field/FormField';
import { FormFieldColumn } from '../form-grid/form-field-column/FormFieldColumn';
import { FormFieldRow } from '../form-grid/form-field-row/FormFieldRow';
import { Column } from '../grid/column/Column';
import { Row } from '../grid/row/Row';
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

export const CharacterLimit: Story = {
    render: () => (
        <>
            <StoryExplanation>
                characterLimit only sets the count. Visitors can type or paste past it: nothing is cut off, and the
                count turns red. It doesn&apos;t stop a submit either, so check the length in your own validation, and
                pass the message to FormField&apos;s error prop.
                <br />
                <br />
                The text of a disabled or read-only one can&apos;t change, so its count is dimmed and never red.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="with characterLimit" formControl>
                    <Textarea aria-label="Message" characterLimit={500} defaultValue={MESSAGE} />
                </LabeledExample>
                <LabeledExample label="past characterLimit" formControl>
                    <Textarea aria-label="Message" characterLimit={50} defaultValue={MESSAGE} />
                </LabeledExample>
                <LabeledExample label="disabled" formControl>
                    <Textarea aria-label="Message" characterLimit={50} defaultValue={MESSAGE} disabled />
                </LabeledExample>
                <LabeledExample label="read-only" formControl>
                    <Textarea aria-label="Message" characterLimit={50} defaultValue={MESSAGE} readOnly />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};

export const MaxLength: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Unlike characterLimit, maxLength is the native one, which the browser guards: typing stops there, and a
                paste is cut off. The count looks the same. Try it in Message.
                <br />
                <br />
                Only a text that was too long from the start can still be over it, like in Notes. Remove one character
                there and press Send: the form doesn&apos;t submit, and the browser&apos;s message shows under the
                field. The browser only checks a text the visitor has edited, so without that edit the form does submit.
            </StoryExplanation>
            <Form onSubmit={event => event.preventDefault()}>
                <FormFieldRow>
                    <FormFieldColumn>
                        <FormField label="Message" control={<Textarea name="message" maxLength={50} />} />
                    </FormFieldColumn>
                    <FormFieldColumn>
                        <FormField
                            label="Notes"
                            control={<Textarea name="notes" maxLength={50} defaultValue={MESSAGE} />}
                        />
                    </FormFieldColumn>
                </FormFieldRow>
                <Row>
                    <Column>
                        <Row justify="end">
                            <Button type="submit">Send</Button>
                        </Row>
                    </Column>
                </Row>
            </Form>
        </>
    ),
};

export const CharacterCount: Story = {
    render: () => (
        <>
            <StoryExplanation>
                characterCount is true by default, and shows the count when there&apos;s a characterLimit or maxLength.
                With false there is no count. A callback gets the count and the limit, and returns the text to show. It
                also works without a limit.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="true (default)" formControl>
                    <Textarea aria-label="Message" characterLimit={500} defaultValue={MESSAGE} />
                </LabeledExample>
                <LabeledExample label="false" formControl>
                    <Textarea aria-label="Message" characterLimit={500} defaultValue={MESSAGE} characterCount={false} />
                </LabeledExample>
                <LabeledExample label="callback" formControl>
                    <Textarea
                        aria-label="Message"
                        characterLimit={500}
                        defaultValue={MESSAGE}
                        characterCount={({ count, limit }) => `${count} of ${limit} characters`}
                    />
                </LabeledExample>
                <LabeledExample label="callback, without a limit" formControl>
                    <Textarea
                        aria-label="Message"
                        defaultValue={MESSAGE}
                        characterCount={({ count }) => `${count} characters`}
                    />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};
