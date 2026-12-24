// Generated from FormField.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { cloneElement, type ComponentProps, type FormEvent, type ReactElement } from 'react';
import { runAxe } from '@/utils/run-axe';
import { FormField } from './FormField';
import css from './FormField.module.scss';
import { Form } from '../form/Form';
import { Checkbox } from '../checkbox/Checkbox';
import { CheckboxGroup } from '../checkbox-group/CheckboxGroup';
import { DatePicker } from '../date-picker/DatePicker';
import { EmailInput } from '../email-input/EmailInput';
import { Input } from '../input/Input';
import { NumberInput } from '../number-input/NumberInput';
import { PhoneInput } from '../phone-input/PhoneInput';
import { RadioGroup } from '../radio-group/RadioGroup';
import { SearchInput } from '../search-input/SearchInput';
import { Select } from '../select/Select';
import { Textarea } from '../textarea/Textarea';
import { TimeInput } from '../time-input/TimeInput';
import { dictionary } from '@/dictionary/dictionary';
import labelCss from '@/components/atoms/label/Label.module.scss';

const LABEL = 'Category';
const DESCRIPTION = 'We only use this for your confirmation.';
const ERROR = 'Choose a category.';
const HINT = 'You can change this later.';
const OWN_LABEL = 'Main category';
const NEIGHBOUR_LABEL = 'No end date';
const NEIGHBOUR_OPTIONS = [{ value: 'no-end-date', label: NEIGHBOUR_LABEL }];
const FORM_ERROR = 'This email address is already in use.';

const OPTIONAL_MARKER = `(${dictionary('label.optional')})`;
const OPTIONAL_LABEL = `${LABEL} ${OPTIONAL_MARKER}`;

type ControlProps = Pick<
    ComponentProps<'input'>,
    'id' | 'name' | 'aria-labelledby' | 'aria-describedby' | 'onFocus' | 'onBlur' | 'disabled'
> & { defaultValue?: unknown };

type ControlCase = {
    name: string;
    control: ReactElement<ControlProps>;
    optionalControl: ReactElement;
    value: unknown;
    role: 'textbox' | 'searchbox' | 'combobox' | 'button';
};

const CONTROLS: ControlCase[] = [
    { name: 'Input', control: <Input required />, optionalControl: <Input />, value: 'Jane', role: 'textbox' },
    {
        name: 'Textarea',
        control: <Textarea required />,
        optionalControl: <Textarea />,
        value: 'Hello',
        role: 'textbox',
    },
    {
        name: 'NumberInput',
        control: <NumberInput required />,
        optionalControl: <NumberInput />,
        value: 3,
        role: 'textbox',
    },
    {
        name: 'EmailInput',
        control: <EmailInput required />,
        optionalControl: <EmailInput />,
        value: 'jane@example.com',
        role: 'textbox',
    },
    {
        name: 'SearchInput',
        control: <SearchInput required />,
        optionalControl: <SearchInput />,
        value: 'apple',
        role: 'searchbox',
    },
    {
        name: 'PhoneInput',
        control: <PhoneInput required />,
        optionalControl: <PhoneInput />,
        value: '0612345678',
        role: 'textbox',
    },
    {
        name: 'Select',
        control: <Select options={[{ label: 'General', value: 'general' }]} placeholder="Choose an option" required />,
        optionalControl: <Select options={[{ label: 'General', value: 'general' }]} placeholder="Choose an option" />,
        value: 'general',
        role: 'combobox',
    },
    {
        name: 'DatePicker',
        control: <DatePicker placeholder="Choose a date" required />,
        optionalControl: <DatePicker placeholder="Choose a date" />,
        value: new Date(2030, 5, 10),
        role: 'button',
    },
    {
        name: 'multiple DatePicker',
        control: <DatePicker mode="multiple" placeholder="Choose dates" required />,
        optionalControl: <DatePicker mode="multiple" placeholder="Choose dates" />,
        value: [new Date(2030, 5, 10)],
        role: 'button',
    },
    {
        name: 'range DatePicker',
        control: <DatePicker mode="range" placeholder="Choose a period" required />,
        optionalControl: <DatePicker mode="range" placeholder="Choose a period" />,
        value: { from: new Date(2030, 5, 10), to: new Date(2030, 5, 20) },
        role: 'button',
    },
    {
        name: 'TimeInput',
        control: <TimeInput placeholder="Choose a time" required />,
        optionalControl: <TimeInput placeholder="Choose a time" />,
        value: '10:00',
        role: 'combobox',
    },
    { name: 'native input', control: <input required />, optionalControl: <input />, value: 'Jane', role: 'textbox' },
    {
        name: 'native textarea',
        control: <textarea required />,
        optionalControl: <textarea />,
        value: 'Hello',
        role: 'textbox',
    },
    {
        name: 'native select',
        control: (
            <select required>
                <option value="">Choose an option</option>
                <option value="general">General</option>
            </select>
        ),
        optionalControl: (
            <select>
                <option value="">Choose an option</option>
                <option value="general">General</option>
            </select>
        ),
        value: 'general',
        role: 'combobox',
    },
];

const OPTIONS = [
    { label: 'Question', value: 'question' },
    { label: 'Feedback', value: 'feedback' },
];

function TestInput() {
    return <input />;
}

const UNAVAILABLE_DATE = dictionary('datePicker.unavailableDate');
const JUNE_15_2030 = new Date(2030, 5, 15);

describe('FormField', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe.each(CONTROLS)('with a $name', ({ control, optionalControl, value, role }) => {
        it('adds the optional marker to the name of an optional control', () => {
            render(<FormField label={LABEL} control={optionalControl} />);

            const labelledControl = screen.getByLabelText(OPTIONAL_LABEL);
            const controlByRole = screen.getByRole(role, { name: OPTIONAL_LABEL });

            expect(labelledControl).toBe(controlByRole);
        });

        it('gives a required control no optional marker', () => {
            render(<FormField label={LABEL} control={control} />);

            const controlByRole = screen.getByRole(role);

            expect(controlByRole).toHaveAccessibleName(LABEL);
        });

        it('adds the optional marker to the name of a wrapped optional control', () => {
            render(
                <FormField
                    label={LABEL}
                    control={optionalControl}
                    wrapControl={wrappedControl => <div>{wrappedControl}</div>}
                />,
            );

            const controlByRole = screen.getByRole(role);

            expect(controlByRole).toHaveAccessibleName(OPTIONAL_LABEL);
        });

        it('gives a wrapped required control no optional marker', () => {
            render(
                <FormField
                    label={LABEL}
                    control={control}
                    wrapControl={wrappedControl => <div>{wrappedControl}</div>}
                />,
            );

            const controlByRole = screen.getByRole(role);

            expect(controlByRole).toHaveAccessibleName(LABEL);
        });

        it('labels the control', () => {
            render(<FormField label={LABEL} control={control} />);

            const labelledControl = screen.getByLabelText(LABEL);
            const controlByRole = screen.getByRole(role);

            expect(labelledControl).toBe(controlByRole);
        });

        it('describes the control with the description and the error', () => {
            render(<FormField label={LABEL} description={DESCRIPTION} error={ERROR} control={control} />);

            const labelledControl = screen.getByLabelText(LABEL);

            expect(labelledControl).toHaveAccessibleDescription(`${DESCRIPTION} ${ERROR}`);
        });

        it('keeps a visually hidden label as the accessible name', () => {
            render(<FormField label={LABEL} labelSrOnly control={control} />);

            const controlByRole = screen.getByRole(role);
            const label = screen.getByText(LABEL);

            expect(controlByRole).toHaveAccessibleName(LABEL);
            expect(label).toHaveClass('sr-only');
        });

        it('marks the control invalid', () => {
            render(<FormField label={LABEL} invalid control={control} />);

            const labelledControl = screen.getByLabelText(LABEL);

            expect(labelledControl).toHaveAttribute('aria-invalid', 'true');
            expect(labelledControl).toHaveAttribute('data-invalid');
        });

        it('marks the control invalid when it has an error', () => {
            render(<FormField label={LABEL} error={ERROR} control={control} />);

            const labelledControl = screen.getByLabelText(LABEL);
            const errorMessage = screen.getByText(ERROR);

            expect(errorMessage).toBeVisible();
            expect(labelledControl).toHaveAttribute('aria-invalid', 'true');
            expect(labelledControl).toHaveAttribute('data-invalid');
        });

        it('marks the control disabled', () => {
            render(<FormField label={LABEL} disabled control={control} />);

            const labelledControl = screen.getByLabelText(LABEL);

            expect(labelledControl).toBeDisabled();
            expect(labelledControl).toHaveAttribute('data-disabled');
        });

        it('dims its label when only the control is disabled', () => {
            render(<FormField label={LABEL} control={cloneElement(control, { disabled: true })} />);

            const label = screen.getByText(LABEL);

            expect(label).toHaveAttribute('data-disabled');
        });

        it('submits nothing in a disabled field', () => {
            const filledControl = cloneElement(control, { name: 'category', defaultValue: value });
            const { rerender } = render(
                <form aria-label="Event">
                    <FormField label={LABEL} control={filledControl} />
                </form>,
            );

            const form = screen.getByRole<HTMLFormElement>('form');

            expect([...new FormData(form)]).not.toEqual([]);

            rerender(
                <form aria-label="Event">
                    <FormField label={LABEL} disabled control={filledControl} />
                </form>,
            );

            expect([...new FormData(form)]).toEqual([]);
        });

        it('blocks the submit and is marked invalid while required and empty', async () => {
            const user = userEvent.setup();
            const onSubmit = jest.fn((event: FormEvent) => event.preventDefault());
            render(
                <Form onSubmit={onSubmit}>
                    <FormField label={LABEL} control={control} />
                    <button type="submit">Submit</button>
                </Form>,
            );

            const labelledControl = screen.getByLabelText(LABEL);
            const submitButton = screen.getByRole('button', { name: 'Submit' });
            await user.click(submitButton);

            expect(onSubmit).not.toHaveBeenCalled();
            expect(labelledControl).toHaveAttribute('aria-invalid', 'true');
        });

        it("doesn't block the submit while required and empty in a disabled field", async () => {
            const user = userEvent.setup();
            const onSubmit = jest.fn((event: FormEvent) => event.preventDefault());
            render(
                <Form onSubmit={onSubmit}>
                    <FormField label={LABEL} disabled control={control} />
                    <button type="submit">Submit</button>
                </Form>,
            );

            const labelledControl = screen.getByLabelText(LABEL);
            const submitButton = screen.getByRole('button', { name: 'Submit' });
            await user.click(submitButton);

            expect(onSubmit).toHaveBeenCalledTimes(1);
            expect(labelledControl).not.toHaveAttribute('aria-invalid');
        });

        it('keeps the links when the control is wrapped', () => {
            render(
                <FormField
                    label={LABEL}
                    description={DESCRIPTION}
                    control={control}
                    wrapControl={wrappedControl => <div data-testid="wrapper">{wrappedControl}</div>}
                />,
            );

            const wrapper = screen.getByTestId('wrapper');
            const labelledControl = screen.getByLabelText(LABEL);
            const controlByRole = screen.getByRole(role);

            expect(wrapper).toContainElement(labelledControl);
            expect(labelledControl).toBe(controlByRole);
            expect(labelledControl).toHaveAccessibleDescription(DESCRIPTION);
        });

        it("points the label at the control's own id", () => {
            render(<FormField label={LABEL} control={cloneElement(control, { id: 'own-id' })} />);

            const controlByRole = screen.getByRole(role);
            const label = screen.getByText<HTMLLabelElement>(LABEL);

            expect(controlByRole).toHaveAttribute('id', 'own-id');
            expect(label.control).toBe(controlByRole);
        });

        it("adds the description and the error to the control's own aria-describedby", () => {
            render(
                <>
                    <p id="hint">{HINT}</p>
                    <FormField
                        label={LABEL}
                        description={DESCRIPTION}
                        error={ERROR}
                        control={cloneElement(control, { 'aria-describedby': 'hint' })}
                    />
                </>,
            );

            const controlByRole = screen.getByRole(role);

            expect(controlByRole).toHaveAccessibleDescription(`${HINT} ${DESCRIPTION} ${ERROR}`);
        });

        it("names the control after its own aria-labelledby over the field's label", () => {
            render(
                <>
                    <p id="own-label">{OWN_LABEL}</p>
                    <FormField label={LABEL} control={cloneElement(control, { 'aria-labelledby': 'own-label' })} />
                </>,
            );

            const controlByRole = screen.getByRole(role);

            expect(controlByRole).toHaveAccessibleName(OWN_LABEL);
        });

        it("calls the control's own onFocus and onBlur and still marks it touched", async () => {
            const user = userEvent.setup();
            const onFocus = jest.fn();
            const onBlur = jest.fn();
            render(<FormField label={LABEL} control={cloneElement(control, { onFocus, onBlur })} />);

            const controlByRole = screen.getByRole(role);
            await user.tab();
            await user.tab();

            expect(onFocus).toHaveBeenCalledTimes(1);
            expect(onBlur).toHaveBeenCalledTimes(1);
            expect(controlByRole).toHaveAttribute('data-touched');
        });
    });

    it('shows the label by default', () => {
        render(<FormField label={LABEL} control={<Input required />} />);

        const label = screen.getByText(LABEL);

        expect(label).not.toHaveClass('sr-only');
    });

    it('marks its label read-only with a read-only control', () => {
        render(<FormField label={LABEL} control={<Input required readOnly />} />);

        const label = screen.getByText(LABEL);

        expect(label).toHaveClass(labelCss['read-only']);
    });

    it('leaves the optional marker out with hideOptionalMarker', () => {
        render(<FormField label={LABEL} hideOptionalMarker control={<Input />} />);

        const input = screen.getByRole('textbox');

        expect(input).toHaveAccessibleName(LABEL);
    });

    it('keeps the optional marker of a visually hidden label in the accessible name', () => {
        render(<FormField label={LABEL} labelSrOnly control={<Input />} />);

        const input = screen.getByRole('textbox');
        const label = screen.getByText(LABEL);
        const optionalMarker = screen.getByText(OPTIONAL_MARKER);

        expect(label).toHaveClass('sr-only');
        expect(label).toContainElement(optionalMarker);
        expect(input).toHaveAccessibleName(OPTIONAL_LABEL);
    });

    it.each([
        { name: 'a div', control: <div /> },
        { name: 'a custom component', control: <TestInput /> },
    ])('throws for $name as the control', ({ control }) => {
        // React logs the error it rethrows; keep the test output clean.
        jest.spyOn(console, 'error').mockImplementation(() => {});

        const renderField = () => render(<FormField label={LABEL} control={control} />);

        expect(renderField).toThrow(
            'The control prop only supports Select, Input, EmailInput, SearchInput, PhoneInput, DatePicker, TimeInput, Textarea, NumberInput or their native equivalents. If you need to wrap the control use the wrapControl property.',
        );
    });

    it('throws for a Checkbox as the control', () => {
        // React logs the error it rethrows; keep the test output clean.
        jest.spyOn(console, 'error').mockImplementation(() => {});

        const renderField = () => render(<FormField label={LABEL} control={<Checkbox label={LABEL} />} />);

        expect(renderField).toThrow('A Checkbox renders its own field and label, so render it without FormField.');
    });

    it('shows each of several errors', () => {
        render(<FormField label={LABEL} error={[ERROR, 'Choose a date.']} control={<Input required />} />);

        const labelledControl = screen.getByLabelText(LABEL);

        expect(labelledControl).toHaveAttribute('aria-invalid', 'true');
        expect(labelledControl).toHaveAccessibleDescription(`${ERROR} Choose a date.`);
    });

    it('marks the control invalid for an error without a text', () => {
        render(<FormField label={LABEL} error="" control={<Input required />} />);

        const labelledControl = screen.getByLabelText(LABEL);

        expect(labelledControl).toHaveAttribute('aria-invalid', 'true');
    });

    it("doesn't mark the control invalid for an empty list of errors", () => {
        render(<FormField label={LABEL} error={[]} control={<Input required />} />);

        const labelledControl = screen.getByLabelText(LABEL);

        expect(labelledControl).not.toHaveAttribute('aria-invalid');
        expect(labelledControl).not.toHaveAttribute('aria-describedby');
    });

    it('puts the control and what it renders in one element', () => {
        render(<FormField label={LABEL} control={<Textarea maxLength={500} required />} />);

        const labelledControl = screen.getByLabelText(LABEL);
        const characterCount = screen.getByText('0/500');
        const controlSlot = labelledControl.parentElement;

        expect(controlSlot).toHaveClass(css.control);
        expect(controlSlot).toContainElement(characterCount);
    });

    it('puts a wrapped control in the same one element', () => {
        render(
            <FormField
                label={LABEL}
                control={<Input required />}
                wrapControl={wrappedControl => <div data-testid="wrapper">{wrappedControl}</div>}
            />,
        );

        const wrapper = screen.getByTestId('wrapper');
        const controlSlot = wrapper.parentElement;

        expect(controlSlot).toHaveClass(css.control);
    });

    it('places the label in its own row', () => {
        render(<FormField label={LABEL} control={<Input required />} />);

        const label = screen.getByText(LABEL);

        expect(label).toHaveClass(css.label);
    });

    it('places the description in its own row', () => {
        render(<FormField label={LABEL} description={DESCRIPTION} control={<Input required />} />);

        const description = screen.getByText(DESCRIPTION);

        expect(description).toHaveClass(css.description);
    });

    it('places the errors in the control row, under the control', () => {
        render(<FormField label={LABEL} error={ERROR} control={<Input required />} />);

        const errorMessage = screen.getByText(ERROR);
        const errors = errorMessage.parentElement;
        const controlRow = errors?.parentElement;

        expect(controlRow).toHaveClass(css['control-and-errors']);
    });

    it("adds a Textarea's character count to its description", () => {
        render(<FormField label={LABEL} description={DESCRIPTION} control={<Textarea maxLength={500} required />} />);

        const labelledControl = screen.getByLabelText(LABEL);

        expect(labelledControl).toHaveAccessibleDescription(`${DESCRIPTION} 0/500`);
    });

    it("shows Form's errors for each control's name", () => {
        render(
            <Form errors={{ email: FORM_ERROR, topic: 'Choose a topic.', message: 'Tell us a bit more.' }}>
                <FormField label="Email address" control={<Input name="email" required />} />
                <FormField label="Topic" control={<Select name="topic" options={OPTIONS} required />} />
                <FormField label="Message" control={<Textarea name="message" required />} />
            </Form>,
        );

        const input = screen.getByLabelText('Email address');
        const select = screen.getByLabelText('Topic');
        const textarea = screen.getByLabelText('Message');

        expect(input).toHaveAccessibleDescription(FORM_ERROR);
        expect(select).toHaveAccessibleDescription('Choose a topic.');
        expect(textarea).toHaveAccessibleDescription('Tell us a bit more.');
    });

    it.each([
        { name: 'input', control: <input name="category" required /> },
        { name: 'textarea', control: <textarea name="category" required /> },
        { name: 'select', control: <select name="category" required /> },
    ])("shows Form's errors for a native $name's name", ({ control }) => {
        render(
            <Form errors={{ category: ERROR }}>
                <FormField label={LABEL} control={control} />
            </Form>,
        );

        const labelledControl = screen.getByLabelText(LABEL);

        expect(labelledControl).toHaveAccessibleDescription(ERROR);
    });

    it("shows Form's errors for a DatePicker's and a TimeInput's name", () => {
        render(
            <Form errors={{ date: 'Choose a date.', time: 'Choose a time.' }}>
                <FormField label="Date" control={<DatePicker name="date" required />} />
                <FormField label="Time" control={<TimeInput name="time" required />} />
            </Form>,
        );

        const datePicker = screen.getByLabelText('Date');
        const timeInput = screen.getByLabelText('Time');

        expect(datePicker).toHaveAccessibleDescription('Choose a date.');
        expect(timeInput).toHaveAccessibleDescription('Choose a time.');
    });

    it("shows Form's errors for a multiple and a range DatePicker's name", () => {
        render(
            <Form errors={{ dates: 'Choose your dates.', period: 'Choose a period.' }}>
                <FormField label="Dates" control={<DatePicker mode="multiple" name="dates" required />} />
                <FormField label="Period" control={<DatePicker mode="range" name="period" required />} />
            </Form>,
        );

        const multipleDatePicker = screen.getByLabelText('Dates');
        const rangeDatePicker = screen.getByLabelText('Period');

        expect(multipleDatePicker).toHaveAccessibleDescription('Choose your dates.');
        expect(rangeDatePicker).toHaveAccessibleDescription('Choose a period.');
    });

    it.each([
        { name: 'Select', control: <Select options={OPTIONS} defaultValue="question" /> },
        { name: 'TimeInput', control: <TimeInput defaultValue="10:00" /> },
        { name: 'DatePicker', control: <DatePicker defaultValue={new Date(2030, 5, 15)} /> },
        { name: 'multiple DatePicker', control: <DatePicker mode="multiple" defaultValue={[new Date(2030, 5, 15)]} /> },
        {
            name: 'range DatePicker',
            control: <DatePicker mode="range" defaultValue={{ from: new Date(2030, 5, 15) }} />,
        },
    ])('hides the clear button of a $name in a disabled field', ({ control }) => {
        render(<FormField label={LABEL} disabled control={control} />);

        const clearButton = screen.queryByRole('button', { name: dictionary('clearButton.label') });

        expect(clearButton).not.toBeInTheDocument();
    });

    it('disables the step buttons of a NumberInput in a disabled field', () => {
        render(<FormField label={LABEL} disabled control={<NumberInput defaultValue={4} />} />);

        const decrementButton = screen.getByRole('button', { name: dictionary('numberInput.decrement') });
        const incrementButton = screen.getByRole('button', { name: dictionary('numberInput.increment') });

        expect(decrementButton).toBeDisabled();
        expect(incrementButton).toBeDisabled();
    });

    it.each([
        { name: 'Select', control: <Select options={OPTIONS} defaultOpen required /> },
        { name: 'TimeInput', control: <TimeInput defaultOpen required /> },
        { name: 'DatePicker', control: <DatePicker defaultOpen required /> },
        { name: 'multiple DatePicker', control: <DatePicker mode="multiple" defaultOpen required /> },
        { name: 'range DatePicker', control: <DatePicker mode="range" defaultOpen required /> },
    ])('keeps the popup of a $name with defaultOpen closed in a disabled field', ({ control }) => {
        render(<FormField label={LABEL} disabled control={control} />);

        const labelledControl = screen.getByLabelText(LABEL);

        expect(labelledControl).toHaveAttribute('aria-expanded', 'false');
    });

    it('marks a required DatePicker valid again once a day is chosen', async () => {
        const user = userEvent.setup();
        render(
            <Form>
                <FormField label={LABEL} control={<DatePicker name="date" required />} />
                <button type="submit">Submit</button>
            </Form>,
        );

        const datePicker = screen.getByLabelText(LABEL);
        const submitButton = screen.getByRole('button', { name: 'Submit' });
        await user.click(submitButton);
        await user.click(datePicker);
        const [firstEnabledDay] = await screen.findAllByRole('button', { name: /\d{4}/ });
        await user.click(firstEnabledDay);

        expect(datePicker).not.toHaveAttribute('aria-invalid');
    });

    it('keeps a required range DatePicker invalid with only a start date', async () => {
        const user = userEvent.setup();
        render(
            <Form>
                <FormField
                    label={LABEL}
                    control={
                        <DatePicker mode="range" name="date" required defaultValue={{ from: new Date(2030, 5, 10) }} />
                    }
                />
                <button type="submit">Submit</button>
            </Form>,
        );

        const datePicker = screen.getByLabelText(LABEL);
        const submitButton = screen.getByRole('button', { name: 'Submit' });
        await user.click(submitButton);

        expect(datePicker).toHaveAttribute('aria-invalid', 'true');
    });

    it('marks a required range DatePicker valid with a start and end date', async () => {
        const user = userEvent.setup();
        render(
            <Form>
                <FormField
                    label={LABEL}
                    control={
                        <DatePicker
                            mode="range"
                            name="date"
                            required
                            defaultValue={{ from: new Date(2030, 5, 10), to: new Date(2030, 5, 20) }}
                        />
                    }
                />
                <button type="submit">Submit</button>
            </Form>,
        );

        const datePicker = screen.getByLabelText(LABEL);
        const submitButton = screen.getByRole('button', { name: 'Submit' });
        await user.click(submitButton);

        expect(datePicker).not.toHaveAttribute('aria-invalid');
    });

    it('marks a required multiple DatePicker valid with a chosen date', async () => {
        const user = userEvent.setup();
        render(
            <Form>
                <FormField
                    label={LABEL}
                    control={<DatePicker mode="multiple" name="date" required defaultValue={[new Date(2030, 5, 10)]} />}
                />
                <button type="submit">Submit</button>
            </Form>,
        );

        const datePicker = screen.getByLabelText(LABEL);
        const submitButton = screen.getByRole('button', { name: 'Submit' });
        await user.click(submitButton);

        expect(datePicker).not.toHaveAttribute('aria-invalid');
    });

    it("doesn't mark an empty required DatePicker invalid when Enter opens it", async () => {
        const user = userEvent.setup();
        render(
            <Form>
                <FormField label={LABEL} control={<DatePicker name="date" required />} />
            </Form>,
        );

        const datePicker = screen.getByLabelText(LABEL);
        await user.tab();
        await user.keyboard('{Enter}');
        await screen.findByRole('grid');

        expect(datePicker).not.toHaveAttribute('aria-invalid');
    });

    it("doesn't mark an empty required DatePicker invalid on blur when focus moves into its calendar", async () => {
        const user = userEvent.setup();
        render(
            <Form>
                <FormField label={LABEL} validationMode="onBlur" control={<DatePicker name="date" required />} />
            </Form>,
        );

        const datePicker = screen.getByLabelText(LABEL);
        await user.click(datePicker);
        await screen.findByRole('grid');

        expect(datePicker).not.toHaveAttribute('aria-invalid');
    });

    it('focuses an empty required DatePicker when the form is submitted', async () => {
        const user = userEvent.setup();
        render(
            <Form>
                <FormField label={LABEL} control={<DatePicker name="date" required />} />
                <button type="submit">Submit</button>
            </Form>,
        );

        const datePicker = screen.getByLabelText(LABEL);
        const submitButton = screen.getByRole('button', { name: 'Submit' });
        await user.click(submitButton);

        expect(datePicker).toHaveFocus();
    });

    it('marks a failed native check invalid without a message', async () => {
        const user = userEvent.setup();
        render(<FormField label={LABEL} validationMode="onBlur" control={<Input type="email" required />} />);

        const labelledControl = screen.getByLabelText(LABEL);

        await user.type(labelledControl, 'jane@');
        await user.tab();

        expect(labelledControl).toHaveAttribute('aria-invalid', 'true');
        expect(labelledControl).not.toHaveAttribute('aria-describedby');
    });

    describe("with a control's own error", () => {
        const unavailableDatePicker = <DatePicker defaultValue={JUNE_15_2030} disabledDays={JUNE_15_2030} />;

        it('shows the error once', () => {
            render(<FormField label={LABEL} control={unavailableDatePicker} />);

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            const messages = screen.getAllByText(UNAVAILABLE_DATE);

            expect(trigger).toHaveAccessibleDescription(UNAVAILABLE_DATE);
            expect(messages).toHaveLength(1);
        });

        it.each([
            { name: 'Checkbox', neighbour: <Checkbox label={NEIGHBOUR_LABEL} /> },
            {
                name: 'CheckboxGroup',
                neighbour: <CheckboxGroup legend="Period" options={NEIGHBOUR_OPTIONS} />,
            },
            {
                name: 'RadioGroup',
                neighbour: <RadioGroup legend="Period" options={NEIGHBOUR_OPTIONS} />,
            },
        ])('shows the error once with a $name beside the control', ({ neighbour }) => {
            render(
                <FormField
                    label={LABEL}
                    control={unavailableDatePicker}
                    wrapControl={control => (
                        <>
                            {control}
                            {neighbour}
                        </>
                    )}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            const messages = screen.getAllByText(UNAVAILABLE_DATE);

            expect(messages).toHaveLength(1);
            expect(trigger).toHaveAccessibleDescription(UNAVAILABLE_DATE);
        });

        it('keeps the error with a second DatePicker without one beside the control', () => {
            render(
                <FormField
                    label={LABEL}
                    control={unavailableDatePicker}
                    wrapControl={control => (
                        <>
                            {control}
                            <DatePicker aria-label="End date" />
                        </>
                    )}
                />,
            );

            const errorMessage = screen.getByText(UNAVAILABLE_DATE);

            expect(errorMessage).toBeInTheDocument();
        });

        it('shows the error of a second DatePicker beside the control', () => {
            render(
                <FormField
                    label={LABEL}
                    control={<DatePicker />}
                    wrapControl={control => (
                        <>
                            {control}
                            {unavailableDatePicker}
                        </>
                    )}
                />,
            );

            const errorMessage = screen.getByText(UNAVAILABLE_DATE);

            expect(errorMessage).toBeInTheDocument();
        });

        it('marks the control invalid', () => {
            render(<FormField label={LABEL} control={unavailableDatePicker} />);

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });

            expect(trigger).toHaveAttribute('aria-invalid', 'true');
        });

        it('shows the error after its own error', () => {
            render(<FormField label={LABEL} error={ERROR} control={unavailableDatePicker} />);

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });

            expect(trigger).toHaveAccessibleDescription(`${ERROR} ${UNAVAILABLE_DATE}`);
        });

        it("shows the error before Form's error for the control's name", () => {
            render(
                <Form errors={{ date: FORM_ERROR }}>
                    <FormField
                        label={LABEL}
                        control={<DatePicker name="date" defaultValue={JUNE_15_2030} disabledDays={JUNE_15_2030} />}
                    />
                </Form>,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });

            expect(trigger).toHaveAccessibleDescription(`${UNAVAILABLE_DATE} ${FORM_ERROR}`);
        });

        it("still calls the control's own onErrorChange", () => {
            const onErrorChange = jest.fn();
            render(
                <FormField
                    label={LABEL}
                    control={
                        <DatePicker
                            defaultValue={JUNE_15_2030}
                            disabledDays={JUNE_15_2030}
                            onErrorChange={onErrorChange}
                        />
                    }
                />,
            );

            expect(onErrorChange).toHaveBeenLastCalledWith(UNAVAILABLE_DATE);
        });

        it('removes the error once the control clears it', async () => {
            const user = userEvent.setup();
            render(<FormField label={LABEL} control={unavailableDatePicker} />);

            const clearButton = screen.getByRole('button', { name: dictionary('clearButton.label') });
            await user.click(clearButton);
            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });

            expect(trigger).not.toHaveAttribute('aria-invalid');
            expect(trigger).not.toHaveAccessibleDescription(UNAVAILABLE_DATE);
        });

        it('removes the error once the control is replaced', () => {
            const { rerender } = render(<FormField label={LABEL} control={unavailableDatePicker} />);

            rerender(<FormField label={LABEL} control={<Input />} />);
            const labelledControl = screen.getByLabelText(OPTIONAL_LABEL);
            const message = screen.queryByText(UNAVAILABLE_DATE);

            expect(labelledControl).not.toHaveAttribute('aria-invalid');
            expect(message).not.toBeInTheDocument();
        });

        it('blocks the submit of its Form', async () => {
            const user = userEvent.setup();
            const onFormSubmit = jest.fn();
            render(
                <Form onFormSubmit={onFormSubmit}>
                    <FormField
                        label={LABEL}
                        control={<DatePicker name="date" defaultValue={JUNE_15_2030} disabledDays={JUNE_15_2030} />}
                    />
                    <button type="submit">Submit</button>
                </Form>,
            );

            const submitButton = screen.getByRole('button', { name: 'Submit' });
            await user.click(submitButton);

            expect(onFormSubmit).not.toHaveBeenCalled();
        });
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <FormField label={LABEL} description={DESCRIPTION} control={<Input />} />
                <FormField label={LABEL} disabled control={<Input />} />
                <FormField label={LABEL} error={ERROR} control={<Input />} />
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
