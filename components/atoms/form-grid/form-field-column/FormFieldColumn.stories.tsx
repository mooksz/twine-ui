import type { Meta, StoryObj } from '@storybook/nextjs';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { SELECT_TOPIC_OPTIONS } from '@/.storybook/consts/select-topic-options';
import { Checkbox } from '../../checkbox/Checkbox';
import { CheckboxGroup } from '../../checkbox-group/CheckboxGroup';
import { DatePicker } from '../../date-picker/DatePicker';
import { EmailInput } from '../../email-input/EmailInput';
import { FormField } from '../../form-field/FormField';
import { FormFieldRow } from '../form-field-row/FormFieldRow';
import { Input } from '../../input/Input';
import { PhoneInput } from '../../phone-input/PhoneInput';
import { RadioGroup } from '../../radio-group/RadioGroup';
import { Select } from '../../select/Select';
import { TimeInput } from '../../time-input/TimeInput';
import { FormFieldColumn } from './FormFieldColumn';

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
    title: 'Atoms/FormFieldColumn',
    component: FormFieldColumn,
    args: {
        span: 12,
        spanTablet: 6,
        spanLaptop: 4,
        children: <FormField label="Name" control={<Input required placeholder="First and last name" />} />,
    },
    argTypes: {
        children: { control: false },
    },
} satisfies Meta<typeof FormFieldColumn>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
    decorators: [
        Story => (
            <FormFieldRow>
                <Story />
            </FormFieldRow>
        ),
    ],
};

export const Responsive: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Nine fields, each in a FormFieldColumn with spanTablet 6 and spanLaptop 4: six FormFields, a
                CheckboxGroup, a RadioGroup and a Checkbox. Test it with the viewport menu in the toolbar (the one that
                lists Phone, Phablet, Tablet, Laptop and Desktop): Phone and Phablet stack the fields, Tablet shows two
                side by side, Laptop and Desktop three.
            </StoryExplanation>
            <FormFieldRow>
                <FormFieldColumn spanTablet={6} spanLaptop={4}>
                    <FormField label="Name" control={<Input required placeholder="First and last name" />} />
                </FormFieldColumn>
                <FormFieldColumn spanTablet={6} spanLaptop={4}>
                    <FormField label="Email address" control={<EmailInput required placeholder="name@example.com" />} />
                </FormFieldColumn>
                <FormFieldColumn spanTablet={6} spanLaptop={4}>
                    <FormField label="Phone number" control={<PhoneInput required placeholder="(555) 123-4567" />} />
                </FormFieldColumn>
                <FormFieldColumn spanTablet={6} spanLaptop={4}>
                    <FormField
                        label="Topic"
                        control={<Select required options={SELECT_TOPIC_OPTIONS} placeholder="Choose a topic" />}
                    />
                </FormFieldColumn>
                <FormFieldColumn spanTablet={6} spanLaptop={4}>
                    <FormField label="Date" control={<DatePicker required placeholder="Choose a date" />} />
                </FormFieldColumn>
                <FormFieldColumn spanTablet={6} spanLaptop={4}>
                    <FormField label="Time" control={<TimeInput required placeholder="Choose a time" />} />
                </FormFieldColumn>
                <FormFieldColumn spanTablet={6} spanLaptop={4}>
                    <CheckboxGroup
                        legend="How can we reach you?"
                        options={CONTACT_BY_OPTIONS}
                        orientation="horizontal"
                        defaultValue={['email']}
                    />
                </FormFieldColumn>
                <FormFieldColumn spanTablet={6} spanLaptop={4}>
                    <RadioGroup
                        legend="When can we call you?"
                        required
                        options={CALL_TIME_OPTIONS}
                        orientation="horizontal"
                    />
                </FormFieldColumn>
                <FormFieldColumn spanTablet={6} spanLaptop={4}>
                    <Checkbox label="Send me a copy of my order" />
                </FormFieldColumn>
            </FormFieldRow>
        </>
    ),
};
