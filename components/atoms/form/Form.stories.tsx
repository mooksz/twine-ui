import type { Meta, StoryObj } from '@storybook/nextjs';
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
                                required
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
                                required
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
                        control={<NumberInput name="quantity" required min={1} defaultValue={0} />}
                    />
                </FormFieldColumn>
                <FormFieldColumn>
                    <FormField
                        label="Topic"
                        error={fieldErrors.topic}
                        control={
                            <Select name="topic" required options={SELECT_TOPIC_OPTIONS} placeholder="Choose a topic" />
                        }
                    />
                </FormFieldColumn>
                <FormFieldColumn spanTablet={6}>
                    <FormField
                        label="Date"
                        error={fieldErrors.date}
                        control={<DatePicker name="date" required placeholder="Choose a date" />}
                    />
                </FormFieldColumn>
                <FormFieldColumn spanTablet={6}>
                    <FormField
                        label="Time"
                        error={fieldErrors.time}
                        control={<TimeInput name="time" required placeholder="Choose a time" />}
                    />
                </FormFieldColumn>
                <FormFieldColumn>
                    <FormField
                        label="Message"
                        error={fieldErrors.message}
                        control={<Textarea name="message" required maxLength={500} placeholder="Type your message" />}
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
                        required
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
                        required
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
    render: args => (
        <>
            <StoryExplanation>
                This form has no schema, so pressing Send turns its empty required fields red without a message.
            </StoryExplanation>
            <Form {...args} />
        </>
    ),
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
                        control={<EmailInput name="email" required defaultValue="john@gmail.com" />}
                    />
                </FormFieldColumn>
            </FormFieldRow>
        ),
    },
};

export const WithFailedNativeCheck: Story = {
    render: args => (
        <>
            <StoryExplanation>
                Press Send with the field empty, or with john@ in it. The control&apos;s required and type=email checks
                fail, so it turns invalid, but no message shows: Form has noValidate on by default, which turns the
                browser&apos;s popups off. They don&apos;t always explain the problem the way we want, and they
                can&apos;t have our styling. So only use a native check where the app&apos;s own validation checks the
                same thing: its message, passed to error or Form&apos;s errors, then says what&apos;s wrong.
            </StoryExplanation>
            <Form {...args} />
        </>
    ),
    args: {
        children: (
            <>
                <FormFieldRow>
                    <FormFieldColumn {...FIELD_COLUMN}>
                        <FormField label="Email address" control={<EmailInput name="email" required />} />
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
