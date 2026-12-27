import type { Meta, StoryObj } from '@storybook/nextjs';
import { type FormEvent, useState } from 'react';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { SELECT_TOPIC_OPTIONS } from '@/.storybook/consts/select-topic-options';
import { Button } from '../button/Button';
import { Checkbox } from '../checkbox/Checkbox';
import { CheckboxGroup } from '../checkbox-group/CheckboxGroup';
import { DatePicker } from '../date-picker/DatePicker';
import { EmailInput } from '../email-input/EmailInput';
import { FormField } from '../form-field/FormField';
import { FormFieldColumn } from '../form-grid/form-field-column/FormFieldColumn';
import { FormFieldRow } from '../form-grid/form-field-row/FormFieldRow';
import { Column } from '../grid/column/Column';
import { Row } from '../grid/row/Row';
import { Input } from '../input/Input';
import { Link } from '../link/Link';
import { NumberInput } from '../number-input/NumberInput';
import { PhoneInput } from '../phone-input/PhoneInput';
import { RadioGroup } from '../radio-group/RadioGroup';
import { Select } from '../select/Select';
import { Textarea } from '../textarea/Textarea';
import { TimeInput } from '../time-input/TimeInput';
import { Form } from './Form';

type ContactFieldName =
    'name' | 'email' | 'topic' | 'date' | 'time' | 'quantity' | 'message' | 'contactBy' | 'callTime' | 'terms';

type ContactFormFieldsProps = {
    fieldErrors?: Partial<Record<ContactFieldName, string>>;
};

const CONTACT_BY_OPTIONS = [
    { value: 'email', label: 'By email' },
    { value: 'phone', label: 'By phone' },
];

const CALL_TIME_OPTIONS = [
    { value: 'morning', label: 'In the morning' },
    { value: 'afternoon', label: 'In the afternoon' },
    { value: 'evening', label: 'In the evening' },
];

// A contact detail field's FormFieldColumn, as in the contact form below.
const FIELD_COLUMN = { spanTablet: 6, spanLaptop: 4 } as const;

/**
 * A small contact form's fields, combining the form Atoms: the Form's children.
 * Laid out like a typical contact form: the contact
 * details three across on a laptop, two on a tablet, stacked on a phone and phablet.
 */
function ContactFormFields(props: Readonly<ContactFormFieldsProps>) {
    const { fieldErrors = {} } = props;

    return (
        <>
            <FormFieldRow>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField
                        label="Name"
                        error={fieldErrors.name}
                        control={
                            <Input
                                name="name"
                                autoComplete="name"
                                placeholder="First and last name"
                                defaultValue="John Smith"
                            />
                        }
                    />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField
                        label="Email address"
                        error={fieldErrors.email}
                        control={
                            <EmailInput
                                name="email"
                                autoComplete="email"
                                placeholder="name@example.com"
                                defaultValue="john@example.com"
                            />
                        }
                    />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField
                        label="Phone number"
                        control={<PhoneInput name="phone" autoComplete="tel" placeholder="(555) 123-4567" />}
                    />
                </FormFieldColumn>
                <FormFieldColumn>
                    <FormField
                        label="Quantity"
                        error={fieldErrors.quantity}
                        control={<NumberInput name="quantity" defaultValue={0} />}
                    />
                </FormFieldColumn>
                <FormFieldColumn>
                    <FormField
                        label="Topic"
                        error={fieldErrors.topic}
                        control={<Select name="topic" options={SELECT_TOPIC_OPTIONS} placeholder="Choose a topic" />}
                    />
                </FormFieldColumn>
                <FormFieldColumn spanTablet={6}>
                    <FormField
                        label="Date"
                        error={fieldErrors.date}
                        control={<DatePicker name="date" placeholder="Choose a date" />}
                    />
                </FormFieldColumn>
                <FormFieldColumn spanTablet={6}>
                    <FormField
                        label="Time"
                        error={fieldErrors.time}
                        control={<TimeInput name="time" placeholder="Choose a time" />}
                    />
                </FormFieldColumn>
                <FormFieldColumn>
                    <FormField
                        label="Message"
                        error={fieldErrors.message}
                        control={<Textarea name="message" maxLength={500} placeholder="Type your message" />}
                    />
                </FormFieldColumn>
                <FormFieldColumn>
                    <CheckboxGroup
                        legend="How can we reach you?"
                        name="contactBy"
                        options={CONTACT_BY_OPTIONS}
                        orientation="horizontal"
                        defaultValue={['email']}
                        error={fieldErrors.contactBy}
                    />
                </FormFieldColumn>
                <FormFieldColumn>
                    <RadioGroup
                        legend="When can we call you?"
                        name="callTime"
                        options={CALL_TIME_OPTIONS}
                        orientation="horizontal"
                        error={fieldErrors.callTime}
                    />
                </FormFieldColumn>
                <FormFieldColumn>
                    <Checkbox
                        label={
                            <>
                                I accept the{' '}
                                <Link href="/" variant="inline-link">
                                    terms
                                </Link>
                            </>
                        }
                        name="terms"
                        error={fieldErrors.terms}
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
        </>
    );
}

/** A form whose app checks the values in onSubmit and passes the messages to Form's errors. */
function AppValidatedForm() {
    const [errors, setErrors] = useState<Record<string, string>>({});

    function onSubmitForm(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const nextErrors: Record<string, string> = {};

        if (!formData.get('name')) nextErrors.name = 'Enter your name.';
        if (!formData.get('topic')) nextErrors.topic = 'Choose a topic.';

        setErrors(nextErrors);
    }

    return (
        <Form errors={errors} onSubmit={onSubmitForm}>
            <FormFieldRow>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField label="Name" control={<Input name="name" placeholder="First and last name" />} />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField
                        label="Topic"
                        control={<Select name="topic" options={SELECT_TOPIC_OPTIONS} placeholder="Choose a topic" />}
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
    );
}

const meta = {
    title: 'Atoms/Form',
    component: Form,
    args: {
        onSubmit: event => event.preventDefault(),
        children: <ContactFormFields />,
    },
    argTypes: {
        children: { control: false },
    },
} satisfies Meta<typeof Form>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const WithFormErrors: Story = {
    render: args => (
        <>
            <StoryExplanation>
                Form&apos;s errors prop: messages keyed by control name. Each shows under the field whose control has
                that name. Editing a field clears its message. Test the layout with the viewport menu in the toolbar
                (the one that lists Phone, Phablet, Tablet, Laptop and Desktop): Phone and Phablet stack the fields,
                Tablet puts Name and Email address side by side, Laptop and Desktop put Phone number next to them.
            </StoryExplanation>
            <Form {...args} />
        </>
    ),
    args: {
        errors: {
            name: 'Enter your name.',
            email: 'Enter a valid email address.',
            topic: 'Choose a topic.',
            date: 'Choose a date.',
            time: 'Choose a time.',
            quantity: 'Order at least one.',
            message: 'Tell us a bit more about your question.',
            contactBy: 'Choose at least one way to reach you.',
            callTime: 'Choose a time.',
            terms: 'Accept the terms to continue.',
        },
    },
};

export const WithFieldErrors: Story = {
    render: args => (
        <>
            <StoryExplanation>
                Each field&apos;s own error prop: a message passed straight to the field. It needs no Form or name, so
                it also works for a controlled input outside a form. It stays until the app clears it. Most fields here
                are a FormField, which takes the error. The CheckboxGroup, RadioGroup and Checkbox at the bottom are a
                field of their own, without a FormField, so they take the error themselves. Test the layout with the
                viewport menu in the toolbar (the one that lists Phone, Phablet, Tablet, Laptop and Desktop): Phone and
                Phablet stack the fields, Tablet puts Name and Email address side by side, Laptop and Desktop put Phone
                number next to them.
            </StoryExplanation>
            <Form {...args} />
        </>
    ),
    args: {
        children: (
            <ContactFormFields
                fieldErrors={{
                    name: 'Enter your name.',
                    email: 'Enter a valid email address.',
                    topic: 'Choose a topic.',
                    date: 'Choose a date.',
                    time: 'Choose a time.',
                    quantity: 'Order at least one.',
                    message: 'Tell us a bit more about your question.',
                    contactBy: 'Choose at least one way to reach you.',
                    callTime: 'Choose a time.',
                    terms: 'Accept the terms to continue.',
                }}
            />
        ),
    },
};

export const WithFieldAndFormError: Story = {
    render: args => (
        <>
            <StoryExplanation>
                A field can get both: its own error prop and Form&apos;s error for its name. Both show, the error prop
                first. Editing the field clears only Form&apos;s. Duplicates are merged, so the same text shows once.
            </StoryExplanation>
            <Form {...args} />
        </>
    ),
    args: {
        errors: { email: ['This email address is already in use.', 'Use your work email address.'] },
        children: (
            <FormFieldRow>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField
                        label="Email address"
                        error="Use your work email address."
                        control={<EmailInput name="email" defaultValue="john@gmail.com" />}
                    />
                </FormFieldColumn>
            </FormFieldRow>
        ),
    },
};

export const WithAppValidation: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Press Send with the fields empty. The app checks the values in onSubmit and passes its messages to
                Form&apos;s errors, which focuses the first invalid field. Filling in a field clears its message. The
                fields have no required: it would block the submit before the app can check anything.
            </StoryExplanation>
            <AppValidatedForm />
        </>
    ),
};

export const WithNativeValidation: Story = {
    render: args => (
        <>
            <StoryExplanation>
                Press Send with the field empty, or with john@ in it. With noValidate={'{false}'} on the Form, the
                browser checks the field&apos;s required and nativeValidation (its type=email) itself and shows its own
                popup, in the browser&apos;s language and without our styling. Use the two together: required without
                noValidate=
                {'{false}'} blocks the submit without a message.
            </StoryExplanation>
            <Form {...args} />
        </>
    ),
    args: {
        noValidate: false,
        children: (
            <>
                <FormFieldRow>
                    <FormFieldColumn {...FIELD_COLUMN}>
                        <FormField
                            label="Email address"
                            control={<EmailInput name="email" required nativeValidation />}
                        />
                    </FormFieldColumn>
                </FormFieldRow>
                <Row>
                    <Column {...FIELD_COLUMN}>
                        <Row justify="end">
                            <Button type="submit">Send</Button>
                        </Row>
                    </Column>
                </Row>
            </>
        ),
    },
};
