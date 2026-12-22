import type { Meta, StoryObj } from '@storybook/nextjs';
import type { ReactElement } from 'react';
import { ForcedStateWrapper } from '@/.storybook/components/forced-state-wrapper/ForcedStateWrapper';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { FormControlWrapper } from '@/.storybook/components/form-control-wrapper/FormControlWrapper';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { SELECT_TOPIC_OPTIONS } from '@/.storybook/consts/select-topic-options';
import { withFormControlWrapper } from '@/.storybook/decorators/with-form-control-wrapper';
import { Button } from '../button/Button';
import { DatePicker } from '../date-picker/DatePicker';
import { EmailInput } from '../email-input/EmailInput';
import { FormFieldColumn } from '../form-grid/form-field-column/FormFieldColumn';
import { FormFieldRow } from '../form-grid/form-field-row/FormFieldRow';
import { Input } from '../input/Input';
import { NumberInput } from '../number-input/NumberInput';
import { PhoneInput } from '../phone-input/PhoneInput';
import { SearchInput } from '../search-input/SearchInput';
import { Select } from '../select/Select';
import { Textarea } from '../textarea/Textarea';
import { TimeInput } from '../time-input/TimeInput';
import { Checkbox } from '../checkbox/Checkbox';
import { FormField } from './FormField';

const meta = {
    title: 'Atoms/FormField',
    component: FormField,
    args: {
        label: 'Name',
        description: 'We use this to address you.',
        control: <Input required placeholder="First and last name" />,
    },
    argTypes: {
        control: { control: false },
    },
} satisfies Meta<typeof FormField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
    decorators: [withFormControlWrapper],
};

type FieldStatesProps = {
    label: string;
    description: string;
    error: string;
    hideOptionalMarker?: boolean;
    emptyControl: ReactElement;
    focusedControl: ReactElement;
    filledControl: ReactElement;
    readOnlyControl: ReactElement;
    invalidControl: ReactElement;
};

// The six states of a field, for one kind of control.
function FieldStates(props: Readonly<FieldStatesProps>) {
    const {
        label,
        description,
        error,
        hideOptionalMarker,
        emptyControl,
        focusedControl,
        filledControl,
        readOnlyControl,
        invalidControl,
    } = props;

    return (
        <ExampleGroup>
            <LabeledExample label="default" formControl>
                <FormField
                    label={label}
                    description={description}
                    control={emptyControl}
                    hideOptionalMarker={hideOptionalMarker}
                />
            </LabeledExample>
            <LabeledExample label="focus" formControl>
                <FormField
                    label={label}
                    description={description}
                    control={focusedControl}
                    hideOptionalMarker={hideOptionalMarker}
                    wrapControl={control => <ForcedStateWrapper state="focus">{control}</ForcedStateWrapper>}
                />
            </LabeledExample>
            <LabeledExample label="filled" formControl>
                <FormField
                    label={label}
                    description={description}
                    control={filledControl}
                    hideOptionalMarker={hideOptionalMarker}
                />
            </LabeledExample>
            <LabeledExample label="disabled" formControl>
                <FormField
                    label={label}
                    description="This field can't be changed right now."
                    control={filledControl}
                    hideOptionalMarker={hideOptionalMarker}
                    disabled
                />
            </LabeledExample>
            <LabeledExample label="read-only" formControl>
                <FormField
                    label={label}
                    description="This field can't be changed."
                    control={readOnlyControl}
                    hideOptionalMarker={hideOptionalMarker}
                />
            </LabeledExample>
            <LabeledExample label="invalid" formControl>
                <FormField
                    label={label}
                    error={error}
                    control={invalidControl}
                    hideOptionalMarker={hideOptionalMarker}
                />
            </LabeledExample>
        </ExampleGroup>
    );
}

// Forces focus on the control inside the focus example's ForcedStateWrapper.
const FORM_CONTROL_FOCUS_PARAMETERS = {
    pseudo: {
        focusVisible: [
            '[data-state="focus"] input',
            '[data-state="focus"] textarea',
            '[data-state="focus"] [role="combobox"]',
            '[data-state="focus"] [aria-haspopup="dialog"]',
        ],
    },
};

export const WithInput: Story = {
    parameters: FORM_CONTROL_FOCUS_PARAMETERS,
    render: () => (
        <FieldStates
            label="Name"
            description="We use this to address you."
            error="Enter your name."
            emptyControl={<Input required placeholder="First and last name" />}
            focusedControl={<Input required placeholder="First and last name" />}
            filledControl={<Input required defaultValue="John Smith" />}
            readOnlyControl={<Input required defaultValue="John Smith" readOnly />}
            invalidControl={<Input required defaultValue="J" />}
        />
    ),
};

export const WithEmailInput: Story = {
    parameters: FORM_CONTROL_FOCUS_PARAMETERS,
    render: () => (
        <FieldStates
            label="Email address"
            description="We only use this for your confirmation."
            error="Enter a valid email address."
            emptyControl={<EmailInput required placeholder="name@example.com" />}
            focusedControl={<EmailInput required placeholder="name@example.com" />}
            filledControl={<EmailInput required defaultValue="john@example.com" />}
            readOnlyControl={<EmailInput required defaultValue="john@example.com" readOnly />}
            invalidControl={<EmailInput required defaultValue="john@example" />}
        />
    ),
};

export const WithPhoneInput: Story = {
    parameters: FORM_CONTROL_FOCUS_PARAMETERS,
    render: () => (
        <FieldStates
            label="Phone number"
            description="We only call you about your order."
            error="Enter a valid phone number."
            emptyControl={<PhoneInput required placeholder="(555) 123-4567" />}
            focusedControl={<PhoneInput required placeholder="(555) 123-4567" />}
            filledControl={<PhoneInput required defaultValue="(555) 987-6543" />}
            readOnlyControl={<PhoneInput required defaultValue="(555) 987-6543" readOnly />}
            invalidControl={<PhoneInput required defaultValue="555" />}
        />
    ),
};

export const WithSearchInput: Story = {
    parameters: FORM_CONTROL_FOCUS_PARAMETERS,
    render: () => (
        <FieldStates
            label="Search"
            description="Search by product name."
            error="Enter at least two characters."
            emptyControl={<SearchInput placeholder="Search products" />}
            focusedControl={<SearchInput placeholder="Search products" />}
            filledControl={<SearchInput defaultValue="running shoes" />}
            readOnlyControl={<SearchInput defaultValue="running shoes" readOnly />}
            invalidControl={<SearchInput defaultValue="r" />}
            hideOptionalMarker
        />
    ),
};

export const WithNumberInput: Story = {
    parameters: FORM_CONTROL_FOCUS_PARAMETERS,
    render: () => (
        <FieldStates
            label="Quantity"
            description="How many you'd like to order."
            error="Order at least one."
            emptyControl={<NumberInput required min={1} defaultValue={1} />}
            focusedControl={<NumberInput required min={1} defaultValue={1} />}
            filledControl={<NumberInput required min={1} defaultValue={4} />}
            readOnlyControl={<NumberInput required min={1} defaultValue={4} readOnly />}
            invalidControl={<NumberInput required defaultValue={0} />}
        />
    ),
};

export const WithTextarea: Story = {
    parameters: FORM_CONTROL_FOCUS_PARAMETERS,
    render: () => (
        <FieldStates
            label="Message"
            description="Tell us as clearly as you can what your question is about."
            error="Tell us a bit more about your question."
            emptyControl={<Textarea required placeholder="Type your message" />}
            focusedControl={<Textarea required placeholder="Type your message" />}
            filledControl={<Textarea required defaultValue="I have a question about my order." />}
            readOnlyControl={<Textarea required defaultValue="I have a question about my order." readOnly />}
            invalidControl={<Textarea required defaultValue="Hi" />}
        />
    ),
};

export const WithSelect: Story = {
    parameters: FORM_CONTROL_FOCUS_PARAMETERS,
    render: () => (
        <FieldStates
            label="Topic"
            description="This helps your message reach the right person."
            error="Choose a topic."
            emptyControl={<Select required options={SELECT_TOPIC_OPTIONS} placeholder="Choose a topic" />}
            focusedControl={<Select required options={SELECT_TOPIC_OPTIONS} placeholder="Choose a topic" />}
            filledControl={<Select required options={SELECT_TOPIC_OPTIONS} defaultValue="general-question" />}
            readOnlyControl={
                <Select required options={SELECT_TOPIC_OPTIONS} defaultValue="general-question" readOnly />
            }
            invalidControl={<Select required options={SELECT_TOPIC_OPTIONS} placeholder="Choose a topic" />}
        />
    ),
};

export const WithDatePicker: Story = {
    parameters: FORM_CONTROL_FOCUS_PARAMETERS,
    render: () => (
        <FieldStates
            label="Date"
            description="The day you'd like us to come by."
            error="Choose a date."
            emptyControl={<DatePicker required placeholder="Choose a date" />}
            focusedControl={<DatePicker required placeholder="Choose a date" />}
            filledControl={<DatePicker required defaultValue={new Date(2030, 5, 15)} />}
            readOnlyControl={<DatePicker required defaultValue={new Date(2030, 5, 15)} readOnly />}
            invalidControl={<DatePicker required placeholder="Choose a date" />}
        />
    ),
};

export const WithCheckboxBesideControl: Story = {
    render: () => (
        <>
            <StoryExplanation>
                This field has a second control below its date: a Checkbox, placed there with wrapControl. The chosen
                date isn&apos;t available, so the DatePicker reports an error. The error belongs to the whole field, so
                it shows once, at the bottom: the Checkbox doesn&apos;t repeat it. Clear the date or choose another one,
                and the error goes away.
            </StoryExplanation>
            <FormControlWrapper>
                <FormField
                    label="End date"
                    control={
                        <DatePicker
                            required
                            defaultValue={new Date(2030, 5, 15)}
                            disabledDays={new Date(2030, 5, 15)}
                        />
                    }
                    wrapControl={control => (
                        <>
                            {control}
                            <Checkbox label="No end date" />
                        </>
                    )}
                />
            </FormControlWrapper>
        </>
    ),
};

export const WithTimeInput: Story = {
    parameters: FORM_CONTROL_FOCUS_PARAMETERS,
    render: () => (
        <FieldStates
            label="Time"
            description="The time you'd like us to come by."
            error="Choose a time."
            emptyControl={<TimeInput required placeholder="Choose a time" />}
            focusedControl={<TimeInput required placeholder="Choose a time" />}
            filledControl={<TimeInput required defaultValue="14:30" />}
            readOnlyControl={<TimeInput required defaultValue="14:30" readOnly />}
            invalidControl={<TimeInput required placeholder="Choose a time" />}
        />
    ),
};

export const Optional: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Fields are required by default, so a required field says nothing. A field whose control has no required
                adds the optional marker after its label.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="required" formControl>
                    <FormField label="Email address" control={<EmailInput required placeholder="name@example.com" />} />
                </LabeledExample>
                <LabeledExample label="optional" formControl>
                    <FormField label="Phone number" control={<PhoneInput placeholder="(555) 123-4567" />} />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};

export const HideOptionalMarker: Story = {
    render: args => (
        <>
            <StoryExplanation>
                hideOptionalMarker leaves the optional marker out, for a field that isn&apos;t a question in a form,
                like a search field. It doesn&apos;t need a required it shouldn&apos;t have.
            </StoryExplanation>
            <FormControlWrapper>
                <FormField {...args} />
            </FormControlWrapper>
        </>
    ),
    args: {
        label: 'Search',
        hideOptionalMarker: true,
        description: undefined,
        control: <SearchInput placeholder="Search products" />,
    },
};

export const HiddenLabel: Story = {
    render: args => (
        <>
            <StoryExplanation>
                labelSrOnly hides the label from view but keeps it as the control&apos;s accessible name, so screen
                readers still announce it. Use it only where the context already says what the field is for, like a
                search field with a placeholder.
            </StoryExplanation>
            <FormControlWrapper>
                <FormField {...args} />
            </FormControlWrapper>
        </>
    ),
    args: {
        label: 'Search',
        labelSrOnly: true,
        hideOptionalMarker: true,
        description: undefined,
        control: <Input type="search" placeholder="Search the site" />,
    },
};

export const InNativeForm: Story = {
    render: args => (
        <>
            <StoryExplanation>
                This field is in a native form element, not in our Form component. Press Send with the field empty: the
                browser blocks the submit and shows its own message in a popup. To handle the errors yourself, add
                noValidate to the form element, check the values when it&apos;s submitted and pass your messages to
                error. Our Form component has noValidate on by default.
            </StoryExplanation>
            <form onSubmit={event => event.preventDefault()}>
                <FormFieldRow>
                    <FormFieldColumn>
                        <FormField {...args} />
                    </FormFieldColumn>
                </FormFieldRow>
                <Button type="submit">Send</Button>
            </form>
        </>
    ),
    args: {
        label: 'Name',
        description: undefined,
        control: <Input name="name" required autoComplete="name" placeholder="First and last name" />,
    },
};
