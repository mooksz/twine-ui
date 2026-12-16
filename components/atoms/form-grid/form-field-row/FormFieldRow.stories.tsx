import type { Meta, StoryObj } from '@storybook/nextjs';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { SELECT_TOPIC_OPTIONS } from '@/.storybook/consts/select-topic-options';
import { Button } from '../../button/Button';
import { Checkbox } from '../../checkbox/Checkbox';
import { CheckboxGroup } from '../../checkbox-group/CheckboxGroup';
import { DatePicker } from '../../date-picker/DatePicker';
import { EmailInput } from '../../email-input/EmailInput';
import { FormField } from '../../form-field/FormField';
import { FormFieldColumn } from '../form-field-column/FormFieldColumn';
import { Column } from '../../grid/column/Column';
import { Row } from '../../grid/row/Row';
import { Input } from '../../input/Input';
import { PhoneInput } from '../../phone-input/PhoneInput';
import { RadioGroup } from '../../radio-group/RadioGroup';
import { Select } from '../../select/Select';
import { TimeInput } from '../../time-input/TimeInput';
import { Textarea } from '../../textarea/Textarea';
import { FormFieldRow } from './FormFieldRow';

const CONTACT_BY_OPTIONS = [
    { value: 'email', label: 'By email' },
    { value: 'phone', label: 'By phone' },
];

const CALL_TIME_OPTIONS = [
    { value: 'morning', label: 'In the morning' },
    { value: 'afternoon', label: 'In the afternoon' },
    { value: 'evening', label: 'In the evening' },
];

const meta = {
    title: 'Atoms/FormFieldRow',
    component: FormFieldRow,
    args: {
        children: (
            <>
                <FormFieldColumn spanTablet={6}>
                    <FormField label="Name" control={<Input required placeholder="First and last name" />} />
                </FormFieldColumn>
                <FormFieldColumn spanTablet={6}>
                    <FormField
                        label="Email address"
                        description="We only use this for your confirmation."
                        control={<EmailInput required placeholder="name@example.com" />}
                    />
                </FormFieldColumn>
            </>
        ),
    },
    argTypes: {
        children: { control: false },
    },
} satisfies Meta<typeof FormFieldRow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

// A field's FormFieldColumn: two across on a tablet, three on a laptop.
const FIELD_COLUMN = { spanTablet: 6, spanLaptop: 4 } as const;

export const Alignment: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Fields without a description, with descriptions of different lengths, with a two-line label and with an
                error, among them a RadioGroup with a description and a Checkbox. Side by side, their labels, the
                RadioGroup&apos;s legend and the Checkbox share one top line, and their controls and the
                RadioGroup&apos;s options one line. Test it with the viewport menu in the toolbar (the one that lists
                Phone, Phablet, Tablet, Laptop and Desktop): Phone and Phablet stack the fields, Tablet shows two side
                by side, Laptop and Desktop three. At every size, the fields next to each other keep their labels and
                their controls lined up.
            </StoryExplanation>
            <FormFieldRow>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField label="Name" control={<Input required placeholder="First and last name" />} />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField
                        label="Email address"
                        description="We only use this for your confirmation."
                        control={<EmailInput required placeholder="name@example.com" />}
                    />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField
                        label="Phone number"
                        description="We only call you about your order, never to sell you anything, and only on working days between nine and five."
                        control={<PhoneInput required placeholder="(555) 123-4567" />}
                    />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField
                        label="Company name and department, if you're ordering for your work"
                        control={<Input required placeholder="Company name" />}
                    />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField
                        label="Postal code"
                        error="Enter a valid postal code."
                        control={<Input required defaultValue="1234" />}
                    />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <Checkbox label="Send me a copy of my order" />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField
                        label="Topic"
                        control={<Select required options={SELECT_TOPIC_OPTIONS} placeholder="Choose a topic" />}
                    />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField label="Date" control={<DatePicker required placeholder="Choose a date" />} />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField label="Time" control={<TimeInput required placeholder="Choose a time" />} />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <RadioGroup
                        legend="When can we call you?"
                        description="We call you back within two working days."
                        required
                        options={CALL_TIME_OPTIONS}
                        orientation="horizontal"
                    />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField label="City" control={<Input required placeholder="City" />} />
                </FormFieldColumn>
            </FormFieldRow>
            <StoryExplanation>
                An error is grouped with its own control: it sits right under the Input, the Textarea and the Checkbox,
                however tall the fields beside it are.
            </StoryExplanation>
            <FormFieldRow>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField
                        label="Postal code"
                        error="Enter a valid postal code."
                        control={<Input required defaultValue="1234" />}
                    />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField label="Message" error="Write a message." control={<Textarea required rows={6} />} />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <Checkbox label="I accept the terms" error="Accept the terms to continue." />
                </FormFieldColumn>
            </FormFieldRow>
        </>
    ),
};

export const FollowedByARow: Story = {
    render: () => (
        <>
            <StoryExplanation>
                A FormFieldRow holds only FormFieldColumns, each with a FormField, CheckboxGroup, RadioGroup or
                Checkbox. Anything else, like a button or a note, goes in a normal Row before or after it. That Row
                keeps the normal gap.
            </StoryExplanation>
            <FormFieldRow>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField label="Street" control={<Input required placeholder="Street and house number" />} />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField label="City" control={<Input required placeholder="City" />} />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <FormField
                        label="Topic"
                        control={<Select required options={SELECT_TOPIC_OPTIONS} placeholder="Choose a topic" />}
                    />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <CheckboxGroup
                        legend="How can we reach you?"
                        options={CONTACT_BY_OPTIONS}
                        orientation="horizontal"
                        defaultValue={['email']}
                    />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <RadioGroup legend="When can we call you?" required options={CALL_TIME_OPTIONS} />
                </FormFieldColumn>
                <FormFieldColumn {...FIELD_COLUMN}>
                    <Checkbox label="Send me a copy of my order" />
                </FormFieldColumn>
            </FormFieldRow>
            <Row>
                <Column>
                    <Button variant="secondary">Add another address</Button>
                </Column>
            </Row>
        </>
    ),
};
