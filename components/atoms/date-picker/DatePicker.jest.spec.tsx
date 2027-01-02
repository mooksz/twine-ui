// Generated from DatePicker.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, type RefObject } from 'react';
import { Field } from '@base-ui/react/field';
import { runAxe } from '@/utils/run-axe';
import { DICTIONARIES } from '@/dictionary/dictionaries';
import { DatePicker } from './DatePicker';
import { Form } from '../form/Form';
import { FormField } from '../form-field/FormField';
import type { DatePickerCalendarProps } from './types/date-picker-props';

const { t } = DICTIONARIES.en;

const LABEL = 'Date';
const PLACEHOLDER = 'Choose a date';
const JUNE_10_2030 = new Date(2030, 5, 10);
const JUNE_15_2030 = new Date(2030, 5, 15);
const JUNE_20_2030 = new Date(2030, 5, 20);
const JUNE_12_2030 = new Date(2030, 5, 12);
const JUNE_16_2030 = new Date(2030, 5, 16);
const JULY_2_2030 = new Date(2030, 6, 2);
const UNAVAILABLE_DATE = t('datePicker.unavailableDate');
const FULLY_BOOKED = 'This day is fully booked.';

type CalendarOptions = DatePickerCalendarProps & { calendarLabel?: string; maxDate?: Date };

const CALENDAR_OPTION_MODES = [
    {
        mode: 'single',
        renderDatePicker: (props: CalendarOptions) => (
            <DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} defaultOpen {...props} />
        ),
    },
    {
        mode: 'multiple',
        renderDatePicker: (props: CalendarOptions) => (
            <DatePicker mode="multiple" aria-label={LABEL} defaultValue={[JUNE_15_2030]} defaultOpen {...props} />
        ),
    },
    {
        mode: 'range',
        renderDatePicker: (props: CalendarOptions) => (
            <DatePicker mode="range" aria-label={LABEL} defaultValue={{ from: JUNE_15_2030 }} defaultOpen {...props} />
        ),
    },
];

const REF_MODES = [
    {
        mode: 'single',
        renderDatePicker: (ref: RefObject<HTMLButtonElement | null>) => (
            <DatePicker ref={ref} name="date" defaultValue={JUNE_15_2030} required />
        ),
    },
    {
        mode: 'multiple',
        renderDatePicker: (ref: RefObject<HTMLButtonElement | null>) => (
            <DatePicker mode="multiple" ref={ref} name="date" defaultValue={[JUNE_15_2030]} required />
        ),
    },
    {
        mode: 'range',
        renderDatePicker: (ref: RefObject<HTMLButtonElement | null>) => (
            <DatePicker
                mode="range"
                ref={ref}
                name="date"
                defaultValue={{ from: JUNE_10_2030, to: JUNE_15_2030 }}
                required
            />
        ),
    },
];

describe('DatePicker', () => {
    describe.each(REF_MODES)('with a ref in $mode mode', ({ renderDatePicker }) => {
        it('points the ref at its trigger', () => {
            const ref = createRef<HTMLButtonElement>();
            render(<FormField label={LABEL} control={renderDatePicker(ref)} />);

            const trigger = screen.getByLabelText(new RegExp(LABEL));

            expect(ref.current).toBe(trigger);
        });

        it('still focuses its trigger when cleared, and when its form is submitted while empty', async () => {
            const user = userEvent.setup();
            const ref = createRef<HTMLButtonElement>();
            render(
                <Form>
                    <FormField label={LABEL} control={renderDatePicker(ref)} />
                    <button type="submit">Submit</button>
                </Form>,
            );

            const trigger = screen.getByLabelText(new RegExp(LABEL));
            const clearButton = screen.getByRole('button', { name: t('clearButton.label') });
            const submitButton = screen.getByRole('button', { name: 'Submit' });

            await user.click(clearButton);

            expect(trigger).toHaveFocus();

            await user.click(submitButton);

            expect(trigger).toHaveFocus();
        });
    });

    it("doesn't call a callback ref again when it renders again", () => {
        const ref = jest.fn();
        const { rerender } = render(<DatePicker ref={ref} placeholder="Before" />);

        rerender(<DatePicker ref={ref} placeholder="After" />);

        expect(ref).toHaveBeenCalledTimes(1);
    });

    it('shows the placeholder in the trigger', () => {
        render(<DatePicker aria-label={LABEL} placeholder={PLACEHOLDER} />);

        const trigger = screen.getByRole('button', { name: LABEL });

        expect(trigger).toHaveTextContent(PLACEHOLDER);
    });

    it('shows the dictionary placeholder without one of its own', () => {
        render(<DatePicker aria-label={LABEL} />);

        const trigger = screen.getByRole('button', { name: LABEL });

        expect(trigger).toHaveTextContent(t('datePicker.placeholder'));
    });

    it('shows the chosen date in the trigger', () => {
        render(<DatePicker aria-label={LABEL} placeholder={PLACEHOLDER} defaultValue={JUNE_15_2030} />);

        const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });

        expect(trigger).toHaveTextContent('June 15, 2030');
    });

    it('opens the calendar on the month of the chosen date', async () => {
        const user = userEvent.setup();
        render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} />);

        const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
        await user.click(trigger);
        const calendar = await screen.findByRole('grid');

        expect(calendar).toHaveAccessibleName('June 2030');
    });

    it('opens the calendar in a dialog', async () => {
        const user = userEvent.setup();
        render(<DatePicker aria-label={LABEL} />);

        const trigger = screen.getByRole('button', { name: LABEL });
        await user.click(trigger);
        const dialog = await screen.findByRole('dialog');
        const calendar = screen.getByRole('grid');

        expect(dialog).toContainElement(calendar);
    });

    it('disables the days before minDate', async () => {
        const user = userEvent.setup();
        render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} minDate={JUNE_10_2030} />);

        const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
        await user.click(trigger);
        const dayBeforeMin = await screen.findByRole('button', { name: /June 9th, 2030/ });

        expect(dayBeforeMin).toBeDisabled();
    });

    it('keeps minDate itself enabled', async () => {
        const user = userEvent.setup();
        render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} minDate={JUNE_10_2030} />);

        const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
        await user.click(trigger);
        const minDate = await screen.findByRole('button', { name: /June 10th, 2030/ });

        expect(minDate).toBeEnabled();
    });

    it('disables the days after maxDate', async () => {
        const user = userEvent.setup();
        render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} maxDate={JUNE_20_2030} />);

        const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
        await user.click(trigger);
        const dayAfterMax = await screen.findByRole('button', { name: /June 21st, 2030/ });

        expect(dayAfterMax).toBeDisabled();
    });

    it('keeps maxDate itself enabled', async () => {
        const user = userEvent.setup();
        render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} maxDate={JUNE_20_2030} />);

        const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
        await user.click(trigger);
        const maxDate = await screen.findByRole('button', { name: /June 20th, 2030/ });

        expect(maxDate).toBeEnabled();
    });

    it('stays within the months of minDate and maxDate', async () => {
        const user = userEvent.setup();
        render(
            <DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} minDate={JUNE_10_2030} maxDate={JUNE_20_2030} />,
        );

        const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
        await user.click(trigger);
        const previousMonthButton = await screen.findByRole('button', { name: 'Go to the Previous Month' });
        const nextMonthButton = screen.getByRole('button', { name: 'Go to the Next Month' });

        expect(previousMonthButton).toHaveAttribute('aria-disabled', 'true');
        expect(nextMonthButton).toHaveAttribute('aria-disabled', 'true');
    });

    it('disables its disabled days', async () => {
        const user = userEvent.setup();
        render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} disabledDays={{ dayOfWeek: [0, 6] }} />);

        const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
        await user.click(trigger);
        const saturday = await screen.findByRole('button', { name: /June 15th, 2030/ });

        expect(saturday).toBeDisabled();
    });

    it("doesn't choose a disabled day that is clicked", async () => {
        const user = userEvent.setup();
        const onValueChange = jest.fn();
        render(
            <DatePicker
                aria-label={LABEL}
                defaultValue={JUNE_15_2030}
                disabledDays={JUNE_20_2030}
                onValueChange={onValueChange}
            />,
        );

        const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
        await user.click(trigger);
        const disabledDay = await screen.findByRole('button', { name: /June 20th, 2030/ });
        await user.click(disabledDay);

        expect(onValueChange).not.toHaveBeenCalled();
    });

    it('disables its disabled days alongside minDate', async () => {
        const user = userEvent.setup();
        render(
            <DatePicker
                aria-label={LABEL}
                defaultValue={JUNE_15_2030}
                minDate={JUNE_10_2030}
                disabledDays={JUNE_20_2030}
            />,
        );

        const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
        await user.click(trigger);
        const dayBeforeMinDate = await screen.findByRole('button', { name: /June 9th, 2030/ });
        const disabledDay = screen.getByRole('button', { name: /June 20th, 2030/ });

        expect(dayBeforeMinDate).toBeDisabled();
        expect(disabledDay).toBeDisabled();
    });

    it('submits the date as YYYY-MM-DD under its name', () => {
        render(
            <form aria-label="Event">
                <DatePicker aria-label={LABEL} name="date" defaultValue={JUNE_15_2030} />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form', { name: 'Event' });
        const formData = new FormData(form);

        expect(formData.get('date')).toBe('2030-06-15');
    });

    it('submits an empty value under its name without a date', () => {
        render(
            <form aria-label="Event">
                <DatePicker aria-label={LABEL} name="date" />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form', { name: 'Event' });
        const formData = new FormData(form);

        expect(formData.get('date')).toBe('');
    });

    it.each([
        {
            mode: 'single',
            datePicker: <DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} />,
            name: 'Date, June 15, 2030',
        },
        {
            mode: 'multiple',
            datePicker: <DatePicker mode="multiple" aria-label={LABEL} defaultValue={[JUNE_10_2030, JUNE_15_2030]} />,
            name: 'Date, June 10, 2030 and June 15, 2030',
        },
        {
            mode: 'range',
            datePicker: (
                <DatePicker mode="range" aria-label={LABEL} defaultValue={{ from: JUNE_15_2030, to: JULY_2_2030 }} />
            ),
            name: 'Date, June 15 – July 2, 2030',
        },
    ])('is named by its own aria-label and what is chosen in $mode mode', ({ datePicker, name }) => {
        render(datePicker);

        const trigger = screen.getByRole('button', { name: new RegExp(`^${LABEL}`) });

        expect(trigger).toHaveAccessibleName(name);
    });

    it('is named by its own aria-label alone while nothing is chosen', () => {
        render(<DatePicker aria-label={LABEL} placeholder={PLACEHOLDER} />);

        const trigger = screen.getByRole('button');

        expect(trigger).toHaveAccessibleName(LABEL);
    });

    it('names the trigger after its label and the chosen date', () => {
        render(
            <>
                <span id="date-label">{LABEL}</span>
                <DatePicker aria-labelledby="date-label" defaultValue={JUNE_15_2030} />
            </>,
        );

        const trigger = screen.getByRole('button', { expanded: false });

        expect(trigger).toHaveAccessibleName(`${LABEL} June 15, 2030`);
    });

    it('names the trigger after its label alone without a date', () => {
        render(
            <>
                <span id="date-label">{LABEL}</span>
                <DatePicker aria-labelledby="date-label" placeholder={PLACEHOLDER} />
            </>,
        );

        const trigger = screen.getByRole('button');

        expect(trigger).toHaveAccessibleName(LABEL);
    });

    it('points the previous month button with a left chevron', async () => {
        const user = userEvent.setup();
        render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} />);

        const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
        await user.click(trigger);
        const previousMonthButton = await screen.findByRole('button', { name: 'Go to the Previous Month' });
        const chevron = previousMonthButton.firstElementChild;

        expect(chevron).toHaveAttribute('data-orientation', 'left');
    });

    it('marks the trigger disabled', () => {
        render(<DatePicker aria-label={LABEL} disabled />);

        const trigger = screen.getByRole('button', { name: LABEL });

        expect(trigger).toBeDisabled();
    });

    it('leaves a disabled, required one out of form validation', () => {
        render(
            <form aria-label="Event">
                <DatePicker aria-label={LABEL} name="date" required disabled />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form', { name: 'Event' });

        expect(form.checkValidity()).toBe(true);
    });

    it("doesn't open the calendar with defaultOpen while disabled", () => {
        render(<DatePicker aria-label={LABEL} defaultOpen disabled />);

        const calendar = screen.queryByRole('grid');

        expect(calendar).not.toBeInTheDocument();
    });

    it('keeps the calendar closed once it is enabled again', () => {
        const { rerender } = render(<DatePicker aria-label={LABEL} defaultOpen />);

        rerender(<DatePicker aria-label={LABEL} defaultOpen disabled />);
        rerender(<DatePicker aria-label={LABEL} defaultOpen />);

        const calendar = screen.queryByRole('grid');

        expect(calendar).not.toBeInTheDocument();
    });

    it('marks the trigger read-only while readOnly', () => {
        render(<DatePicker aria-label={LABEL} readOnly />);

        const trigger = screen.getByRole('button', { name: LABEL });

        expect(trigger).toHaveAttribute('data-readonly');
    });

    it('describes the trigger as read-only while readOnly', () => {
        render(<DatePicker aria-label={LABEL} readOnly />);

        const trigger = screen.getByRole('button', { name: LABEL });

        expect(trigger).toHaveAccessibleDescription(t('datePicker.readOnly'));
    });

    it("keeps its FormField's description next to read-only", () => {
        render(
            <FormField
                label={LABEL}
                description="Pick the day of your event."
                control={<DatePicker required readOnly />}
            />,
        );

        const trigger = screen.getByRole('button', { name: LABEL });

        expect(trigger).toHaveAccessibleDescription(`Pick the day of your event. ${t('datePicker.readOnly')}`);
    });

    it('keeps its own aria-describedby next to read-only', () => {
        render(
            <>
                <p id="date-hint">Pick the day of your event.</p>
                <DatePicker aria-label={LABEL} aria-describedby="date-hint" readOnly />
            </>,
        );

        const trigger = screen.getByRole('button', { name: LABEL });

        expect(trigger).toHaveAccessibleDescription(`Pick the day of your event. ${t('datePicker.readOnly')}`);
    });

    it("doesn't describe the trigger as read-only without readOnly", () => {
        render(<DatePicker aria-label={LABEL} />);

        const trigger = screen.getByRole('button', { name: LABEL });

        expect(trigger).not.toHaveAccessibleDescription();
    });

    it('keeps the trigger focusable while readOnly', async () => {
        const user = userEvent.setup();
        render(<DatePicker aria-label={LABEL} readOnly />);

        const trigger = screen.getByRole('button', { name: LABEL });

        await user.tab();

        expect(trigger).toHaveFocus();
    });

    it("doesn't open the calendar while readOnly", async () => {
        const user = userEvent.setup();
        render(<DatePicker aria-label={LABEL} readOnly />);

        const trigger = screen.getByRole('button', { name: LABEL });

        await user.click(trigger);

        const calendar = screen.queryByRole('grid');

        expect(calendar).not.toBeInTheDocument();
    });

    it("doesn't open the calendar with defaultOpen while readOnly", () => {
        render(<DatePicker aria-label={LABEL} defaultOpen readOnly />);

        const calendar = screen.queryByRole('grid');

        expect(calendar).not.toBeInTheDocument();
    });

    it('leaves a read-only, required one out of form validation', () => {
        render(
            <form aria-label="Event">
                <DatePicker aria-label={LABEL} name="date" required readOnly />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form', { name: 'Event' });

        expect(form.checkValidity()).toBe(true);
    });

    it('submits its date under its name while readOnly', () => {
        render(
            <form aria-label="Event">
                <DatePicker aria-label={LABEL} name="date" defaultValue={JUNE_15_2030} readOnly />
            </form>,
        );

        const form = screen.getByRole('form', { name: 'Event' });

        expect(form).toHaveFormValues({ date: '2030-06-15' });
    });

    it('puts its own id on the trigger', () => {
        render(<DatePicker aria-label={LABEL} id="event-date" />);

        const trigger = screen.getByRole('button', { name: LABEL });

        expect(trigger).toHaveAttribute('id', 'event-date');
    });

    it('calls its own onFocus and onBlur', async () => {
        const user = userEvent.setup();
        const onFocus = jest.fn();
        const onBlur = jest.fn();
        render(<DatePicker aria-label={LABEL} onFocus={onFocus} onBlur={onBlur} />);

        await user.tab();
        await user.tab();

        expect(onFocus).toHaveBeenCalledTimes(1);
        expect(onBlur).toHaveBeenCalledTimes(1);
    });

    it('opens the calendar with defaultOpen', async () => {
        render(<DatePicker aria-label={LABEL} defaultOpen />);

        const calendar = await screen.findByRole('grid');

        expect(calendar).toBeVisible();
    });

    it('takes a controlled value', () => {
        render(<DatePicker aria-label={LABEL} value={JUNE_20_2030} />);

        const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });

        expect(trigger).toHaveTextContent('June 20, 2030');
    });

    it('clears a controlled value with null', () => {
        const { rerender } = render(<DatePicker aria-label={LABEL} placeholder={PLACEHOLDER} value={JUNE_20_2030} />);
        rerender(<DatePicker aria-label={LABEL} placeholder={PLACEHOLDER} value={null} />);

        const trigger = screen.getByRole('button', { name: LABEL });

        expect(trigger).toHaveTextContent(PLACEHOLDER);
    });

    it('shows the calendar icon', () => {
        render(<DatePicker aria-label={LABEL} />);

        const trigger = screen.getByRole('button', { name: LABEL });
        const icon = trigger.querySelector('svg');

        expect(icon).toHaveClass('lucide-calendar');
    });

    it('sets the day that is chosen', async () => {
        const user = userEvent.setup();
        const onValueChange = jest.fn();
        render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} onValueChange={onValueChange} />);

        const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
        await user.click(trigger);
        const day = await screen.findByRole('button', { name: /June 20th, 2030/ });
        await user.click(day);

        expect(onValueChange).toHaveBeenCalledWith(JUNE_20_2030);
    });

    it('shows the day that is chosen in the trigger', async () => {
        const user = userEvent.setup();
        render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} />);

        const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
        await user.click(trigger);
        const day = await screen.findByRole('button', { name: /June 20th, 2030/ });
        await user.click(day);

        expect(trigger).toHaveTextContent('June 20, 2030');
    });

    it('closes the calendar when a day is chosen', async () => {
        const user = userEvent.setup();
        render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} />);

        const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
        await user.click(trigger);
        const day = await screen.findByRole('button', { name: /June 20th, 2030/ });
        await user.click(day);

        await waitFor(() => {
            const calendar = screen.queryByRole('grid');

            expect(calendar).not.toBeInTheDocument();
        });
    });

    it('focuses the trigger when a day is chosen', async () => {
        const user = userEvent.setup();
        render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} />);

        const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
        await user.click(trigger);
        const day = await screen.findByRole('button', { name: /June 20th, 2030/ });
        await user.click(day);

        await waitFor(() => {
            expect(trigger).toHaveFocus();
        });
    });

    describe('with a keyboard', () => {
        it('focuses the chosen day when the calendar opens', async () => {
            const user = userEvent.setup();
            render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} />);

            await user.tab();
            await user.keyboard('{Enter}');
            const chosenDay = await screen.findByRole('button', { name: /June 15th, 2030/ });

            await waitFor(() => {
                expect(chosenDay).toHaveFocus();
            });
        });

        it('chooses a day with the arrow keys and Enter', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} onValueChange={onValueChange} />);

            await user.tab();
            await user.keyboard('{Enter}');
            const chosenDay = await screen.findByRole('button', { name: /June 15th, 2030/ });
            await waitFor(() => {
                expect(chosenDay).toHaveFocus();
            });
            await user.keyboard('{ArrowRight}{Enter}');

            expect(onValueChange).toHaveBeenCalledWith(new Date(2030, 5, 16));
        });

        it('closes the calendar on Escape', async () => {
            const user = userEvent.setup();
            render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} />);

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            await screen.findByRole('grid');
            await user.keyboard('{Escape}');

            await waitFor(() => {
                const calendar = screen.queryByRole('grid');

                expect(calendar).not.toBeInTheDocument();
            });
        });

        it('focuses the trigger on Escape', async () => {
            const user = userEvent.setup();
            render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} />);

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            await screen.findByRole('grid');
            await user.keyboard('{Escape}');

            await waitFor(() => {
                expect(trigger).toHaveFocus();
            });
        });
    });

    describe('emptying', () => {
        it('shows the clear button with a chosen date', () => {
            render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} />);

            const clearButton = screen.queryByRole('button', { name: t('clearButton.label') });

            expect(clearButton).toBeInTheDocument();
        });

        it('hides the clear button without a chosen date', () => {
            render(<DatePicker aria-label={LABEL} />);

            const clearButton = screen.queryByRole('button', { name: t('clearButton.label') });

            expect(clearButton).not.toBeInTheDocument();
        });

        it('hides the clear button while disabled', () => {
            render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} disabled />);

            const clearButton = screen.queryByRole('button', { name: t('clearButton.label') });

            expect(clearButton).not.toBeInTheDocument();
        });

        it('hides the clear button while readOnly', () => {
            render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} readOnly />);

            const clearButton = screen.queryByRole('button', { name: t('clearButton.label') });

            expect(clearButton).not.toBeInTheDocument();
        });

        it('hides the clear button when not clearable', () => {
            render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} clearable={false} />);

            const clearButton = screen.queryByRole('button', { name: t('clearButton.label') });

            expect(clearButton).not.toBeInTheDocument();
        });

        it('shows the placeholder after the clear button is clicked', async () => {
            const user = userEvent.setup();
            render(<DatePicker aria-label={LABEL} placeholder={PLACEHOLDER} defaultValue={JUNE_15_2030} />);

            const clearButton = screen.getByRole('button', { name: t('clearButton.label') });
            await user.click(clearButton);
            const trigger = screen.getByRole('button', { name: LABEL });

            expect(trigger).toHaveTextContent(PLACEHOLDER);
        });

        it('reports null when the clear button is clicked', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} onValueChange={onValueChange} />);

            const clearButton = screen.getByRole('button', { name: t('clearButton.label') });
            await user.click(clearButton);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith(null);
        });

        it('focuses the trigger when the clear button is clicked', async () => {
            const user = userEvent.setup();
            render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} />);

            const clearButton = screen.getByRole('button', { name: t('clearButton.label') });
            await user.click(clearButton);
            const trigger = screen.getByRole('button', { name: LABEL });

            expect(trigger).toHaveFocus();
        });

        it('keeps the calendar closed when the clear button is clicked', async () => {
            const user = userEvent.setup();
            render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} />);

            const clearButton = screen.getByRole('button', { name: t('clearButton.label') });
            await user.click(clearButton);
            const calendar = screen.queryByRole('grid');

            expect(calendar).not.toBeInTheDocument();
        });

        it('reports null when the chosen day is clicked again', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} onValueChange={onValueChange} />);

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const day = await screen.findByRole('button', { name: /June 15th, 2030/ });
            await user.click(day);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith(null);
        });

        it('keeps the chosen day when it is clicked again and not clearable', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <DatePicker
                    aria-label={LABEL}
                    defaultValue={JUNE_15_2030}
                    clearable={false}
                    onValueChange={onValueChange}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const day = await screen.findByRole('button', { name: /June 15th, 2030/ });
            await user.click(day);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith(JUNE_15_2030);
        });
    });

    describe.each(CALENDAR_OPTION_MODES)('calendar options in $mode mode', ({ renderDatePicker }) => {
        it('shows the week numbers with showWeekNumber', async () => {
            render(renderDatePicker({ showWeekNumber: true }));

            const weekNumbers = await screen.findAllByRole('rowheader');

            expect(weekNumbers).toHaveLength(5);
        });

        it('shows six weeks with fixedWeeks', async () => {
            render(renderDatePicker({ fixedWeeks: true }));

            const calendar = await screen.findByRole('grid');
            const rows = within(calendar).getAllByRole('row');

            expect(rows).toHaveLength(6);
        });

        it('shows the days of the previous month with showOutsideDays', async () => {
            render(renderDatePicker({ showOutsideDays: true }));

            const outsideDay = await screen.findByRole('button', { name: /May 31st, 2030/ });

            expect(outsideDay).toBeInTheDocument();
        });

        it('shows two months with a numberOfMonths of 2', async () => {
            render(renderDatePicker({ numberOfMonths: 2 }));

            const months = await screen.findAllByRole('grid');

            expect(months).toHaveLength(2);
        });

        it('goes to the month and year chosen in its dropdowns', async () => {
            const user = userEvent.setup();
            render(renderDatePicker({ captionLayout: 'dropdown', maxDate: new Date(2030, 11, 31) }));

            const monthSelect = await screen.findByRole('combobox', { name: 'Choose the Month' });
            const yearSelect = screen.getByRole('combobox', { name: 'Choose the Year' });

            await user.selectOptions(yearSelect, '2000');
            await user.selectOptions(monthSelect, 'March');

            const calendar = screen.getByRole('grid', { name: 'March 2000' });

            expect(calendar).toBeInTheDocument();
        });

        it.each(['Choose the Month', 'Choose the Year'])(
            'closes on the first click outside after its "%s" dropdown was used',
            async name => {
                const pressingUser = userEvent.setup();
                const clickingUser = userEvent.setup();
                render(renderDatePicker({ captionLayout: 'dropdown', maxDate: new Date(2030, 11, 31) }));

                const dropdown = await screen.findByRole('combobox', { name });
                const calendar = screen.getByRole('dialog');

                // The browser's list swallows the release, so the press never ends. So the next click comes from another user.
                await pressingUser.pointer({ keys: '[MouseLeft>]', target: dropdown });
                await clickingUser.click(document.body);

                await waitFor(() => expect(calendar).not.toBeInTheDocument());
            },
        );

        it('stays open when the mouse is dragged from inside to outside', async () => {
            const user = userEvent.setup();
            render(renderDatePicker({ captionLayout: 'dropdown' }));

            const calendar = await screen.findByRole('dialog');

            await user.pointer([
                { keys: '[MouseLeft>]', target: calendar },
                { target: document.body },
                { keys: '[/MouseLeft]', target: document.body },
            ]);

            expect(calendar).toBeVisible();
        });

        it('names the calendar popup after calendarLabel', async () => {
            render(renderDatePicker({ calendarLabel: 'Choose a delivery date' }));

            const popup = await screen.findByRole('dialog', { name: 'Choose a delivery date' });

            expect(popup).toBeInTheDocument();
        });

        it('shows the footer under the calendar', async () => {
            render(renderDatePicker({ footer: 'Weekends are not available.' }));

            const footer = await screen.findByText('Weekends are not available.');

            expect(footer).toBeInTheDocument();
        });
    });

    describe('with a chosen date that is a disabled day', () => {
        it('shows that the date is unavailable in its FormField', () => {
            render(
                <FormField
                    label={LABEL}
                    control={<DatePicker defaultValue={JUNE_15_2030} disabledDays={JUNE_15_2030} />}
                />,
            );

            const trigger = screen.getByRole('button', { name: /Date/ });

            expect(trigger).toHaveAttribute('aria-invalid', 'true');
            expect(trigger).toHaveAccessibleDescription(UNAVAILABLE_DATE);
        });

        it('reports the unavailable date with onErrorChange', () => {
            const onErrorChange = jest.fn();
            render(
                <DatePicker
                    aria-label={LABEL}
                    defaultValue={JUNE_15_2030}
                    disabledDays={JUNE_15_2030}
                    onErrorChange={onErrorChange}
                />,
            );

            expect(onErrorChange).toHaveBeenLastCalledWith(UNAVAILABLE_DATE);
        });

        it('shows the unavailableDate message from messages in its FormField', () => {
            render(
                <FormField
                    label={LABEL}
                    control={
                        <DatePicker
                            defaultValue={JUNE_15_2030}
                            disabledDays={JUNE_15_2030}
                            messages={{ unavailableDate: FULLY_BOOKED }}
                        />
                    }
                />,
            );

            const trigger = screen.getByRole('button', { name: /Date/ });

            expect(trigger).toHaveAccessibleDescription(FULLY_BOOKED);
        });

        it('reports the unavailableDate message from messages with onErrorChange', () => {
            const onErrorChange = jest.fn();
            render(
                <DatePicker
                    aria-label={LABEL}
                    defaultValue={JUNE_15_2030}
                    disabledDays={JUNE_15_2030}
                    messages={{ unavailableDate: FULLY_BOOKED }}
                    onErrorChange={onErrorChange}
                />,
            );

            expect(onErrorChange).toHaveBeenLastCalledWith(FULLY_BOOKED);
        });

        it('shows the unavailableDate message from messages in its FormField in multiple mode', () => {
            render(
                <FormField
                    label={LABEL}
                    control={
                        <DatePicker
                            mode="multiple"
                            defaultValue={[JUNE_10_2030, JUNE_15_2030]}
                            disabledDays={JUNE_15_2030}
                            messages={{ unavailableDate: FULLY_BOOKED }}
                        />
                    }
                />,
            );

            const trigger = screen.getByRole('button', { name: /Date/ });

            expect(trigger).toHaveAccessibleDescription(FULLY_BOOKED);
        });

        it('reports the unavailableDate message from messages with onErrorChange in multiple mode', () => {
            const onErrorChange = jest.fn();
            render(
                <DatePicker
                    mode="multiple"
                    aria-label={LABEL}
                    defaultValue={[JUNE_10_2030, JUNE_15_2030]}
                    disabledDays={JUNE_15_2030}
                    messages={{ unavailableDate: FULLY_BOOKED }}
                    onErrorChange={onErrorChange}
                />,
            );

            expect(onErrorChange).toHaveBeenLastCalledWith(FULLY_BOOKED);
        });

        it('shows the unavailableDate message from messages in its FormField in range mode', () => {
            render(
                <FormField
                    label={LABEL}
                    control={
                        <DatePicker
                            mode="range"
                            defaultValue={{ from: JUNE_10_2030, to: JUNE_15_2030 }}
                            disabledDays={JUNE_15_2030}
                            messages={{ unavailableDate: FULLY_BOOKED }}
                        />
                    }
                />,
            );

            const trigger = screen.getByRole('button', { name: /Date/ });

            expect(trigger).toHaveAccessibleDescription(FULLY_BOOKED);
        });

        it('reports the unavailableDate message from messages with onErrorChange in range mode', () => {
            const onErrorChange = jest.fn();
            render(
                <DatePicker
                    mode="range"
                    aria-label={LABEL}
                    defaultValue={{ from: JUNE_10_2030, to: JUNE_15_2030 }}
                    disabledDays={JUNE_15_2030}
                    messages={{ unavailableDate: FULLY_BOOKED }}
                    onErrorChange={onErrorChange}
                />,
            );

            expect(onErrorChange).toHaveBeenLastCalledWith(FULLY_BOOKED);
        });

        it('reports no error with onErrorChange once the date is cleared', async () => {
            const user = userEvent.setup();
            const onErrorChange = jest.fn();
            render(
                <DatePicker
                    aria-label={LABEL}
                    defaultValue={JUNE_15_2030}
                    disabledDays={JUNE_15_2030}
                    onErrorChange={onErrorChange}
                />,
            );

            const clearButton = screen.getByRole('button', { name: t('clearButton.label') });
            await user.click(clearButton);

            expect(onErrorChange).toHaveBeenLastCalledWith(undefined);
        });

        it('reports no error with onErrorChange once it unmounts', () => {
            const onErrorChange = jest.fn();
            const { unmount } = render(
                <DatePicker
                    aria-label={LABEL}
                    defaultValue={JUNE_15_2030}
                    disabledDays={JUNE_15_2030}
                    onErrorChange={onErrorChange}
                />,
            );

            unmount();

            expect(onErrorChange).toHaveBeenLastCalledWith(undefined);
        });

        it('shows no error of its own without a FormField', () => {
            render(<DatePicker aria-label={LABEL} defaultValue={JUNE_15_2030} disabledDays={JUNE_15_2030} />);

            const error = screen.queryByText(UNAVAILABLE_DATE);

            expect(error).not.toBeInTheDocument();
        });

        it('shows that a date is unavailable in its FormField in multiple mode', () => {
            render(
                <FormField
                    label={LABEL}
                    control={
                        <DatePicker
                            mode="multiple"
                            defaultValue={[JUNE_10_2030, JUNE_15_2030]}
                            disabledDays={JUNE_15_2030}
                        />
                    }
                />,
            );

            const trigger = screen.getByRole('button', { name: /Date/ });

            expect(trigger).toHaveAccessibleDescription(UNAVAILABLE_DATE);
        });

        it('shows that a date is unavailable in its FormField in range mode', () => {
            render(
                <FormField
                    label={LABEL}
                    control={
                        <DatePicker
                            mode="range"
                            defaultValue={{ from: JUNE_10_2030, to: JUNE_15_2030 }}
                            disabledDays={JUNE_15_2030}
                        />
                    }
                />,
            );

            const trigger = screen.getByRole('button', { name: /Date/ });

            expect(trigger).toHaveAccessibleDescription(UNAVAILABLE_DATE);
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

        it('focuses its trigger when the submit is blocked', async () => {
            const user = userEvent.setup();
            render(
                <Form>
                    <FormField
                        label={LABEL}
                        control={<DatePicker name="date" defaultValue={JUNE_15_2030} disabledDays={JUNE_15_2030} />}
                    />
                    <button type="submit">Submit</button>
                </Form>,
            );

            const trigger = screen.getByRole('button', { name: /Date/ });
            const submitButton = screen.getByRole('button', { name: 'Submit' });
            await user.click(submitButton);

            expect(trigger).toHaveFocus();
        });

        it('submits its Form once an available day is chosen', async () => {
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

            const trigger = screen.getByRole('button', { name: /Date/ });
            await user.click(trigger);
            const day = await screen.findByRole('button', { name: /June 20th, 2030/ });
            await user.click(day);
            const submitButton = screen.getByRole('button', { name: 'Submit' });
            await user.click(submitButton);

            expect(onFormSubmit).toHaveBeenCalledTimes(1);
        });

        it('removes the error once an available day is chosen', async () => {
            const user = userEvent.setup();
            render(
                <FormField
                    label={LABEL}
                    control={<DatePicker defaultValue={JUNE_15_2030} disabledDays={JUNE_15_2030} />}
                />,
            );

            const trigger = screen.getByRole('button', { name: /Date/ });
            await user.click(trigger);
            const day = await screen.findByRole('button', { name: /June 20th, 2030/ });
            await user.click(day);

            expect(trigger).not.toHaveAttribute('aria-invalid');
            expect(trigger).not.toHaveAccessibleDescription(UNAVAILABLE_DATE);
        });

        it('removes the error once the clear button is clicked', async () => {
            const user = userEvent.setup();
            render(
                <FormField
                    label={LABEL}
                    control={<DatePicker defaultValue={JUNE_15_2030} disabledDays={JUNE_15_2030} />}
                />,
            );

            const trigger = screen.getByRole('button', { name: /Date/ });
            const clearButton = screen.getByRole('button', { name: t('clearButton.label') });
            await user.click(clearButton);

            expect(trigger).not.toHaveAttribute('aria-invalid');
        });
    });

    describe('in a clickable parent', () => {
        it("doesn't pass a click on the disabled control to a parent's listener", async () => {
            const user = userEvent.setup();
            const onClickCard = jest.fn();
            render(
                <section aria-label="Card">
                    <DatePicker aria-label={LABEL} disabled />
                </section>,
            );

            const card = screen.getByRole('region', { name: 'Card' });
            card.addEventListener('click', onClickCard);
            const trigger = screen.getByRole('button', { name: LABEL });
            const control = trigger.parentElement as HTMLElement;
            await user.click(control);

            expect(onClickCard).not.toHaveBeenCalled();
        });

        it("doesn't pass a mousedown on the disabled control to a parent's listener", async () => {
            const user = userEvent.setup();
            const onMouseDownCard = jest.fn();
            render(
                <section aria-label="Card">
                    <DatePicker aria-label={LABEL} disabled />
                </section>,
            );

            const card = screen.getByRole('region', { name: 'Card' });
            card.addEventListener('mousedown', onMouseDownCard);
            const trigger = screen.getByRole('button', { name: LABEL });
            const control = trigger.parentElement as HTMLElement;
            await user.click(control);

            expect(onMouseDownCard).not.toHaveBeenCalled();
        });

        it("passes a pointerdown on the disabled control to a parent's listener, like a native disabled button", async () => {
            const user = userEvent.setup();
            const onPointerDownCard = jest.fn();
            render(
                <section aria-label="Card">
                    <DatePicker aria-label={LABEL} disabled />
                </section>,
            );

            const card = screen.getByRole('region', { name: 'Card' });
            card.addEventListener('pointerdown', onPointerDownCard);
            const trigger = screen.getByRole('button', { name: LABEL });
            const control = trigger.parentElement as HTMLElement;
            await user.click(control);

            expect(onPointerDownCard).toHaveBeenCalledTimes(1);
        });

        it("doesn't pass a click on the disabled control to a parent's onClick", async () => {
            const user = userEvent.setup();
            const onClickCard = jest.fn();
            render(
                <div role="presentation" onClick={onClickCard}>
                    <DatePicker aria-label={LABEL} disabled />
                </div>,
            );

            const trigger = screen.getByRole('button', { name: LABEL });
            const control = trigger.parentElement as HTMLElement;
            await user.click(control);

            expect(onClickCard).not.toHaveBeenCalled();
        });

        it("doesn't pass a mousedown on the disabled control to a parent's onMouseDown", async () => {
            const user = userEvent.setup();
            const onMouseDownCard = jest.fn();
            render(
                <div role="presentation" onMouseDown={onMouseDownCard}>
                    <DatePicker aria-label={LABEL} disabled />
                </div>,
            );

            const trigger = screen.getByRole('button', { name: LABEL });
            const control = trigger.parentElement as HTMLElement;
            await user.click(control);

            expect(onMouseDownCard).not.toHaveBeenCalled();
        });

        it("passes a click on the enabled trigger to a parent's listener", async () => {
            const user = userEvent.setup();
            const onClickCard = jest.fn();
            render(
                <section aria-label="Card">
                    <DatePicker aria-label={LABEL} />
                </section>,
            );

            const card = screen.getByRole('region', { name: 'Card' });
            card.addEventListener('click', onClickCard);
            const trigger = screen.getByRole('button', { name: LABEL });
            await user.click(trigger);

            expect(onClickCard).toHaveBeenCalledTimes(1);
        });

        it("passes a mousedown on the enabled trigger to a parent's listener", async () => {
            const user = userEvent.setup();
            const onMouseDownCard = jest.fn();
            render(
                <section aria-label="Card">
                    <DatePicker aria-label={LABEL} />
                </section>,
            );

            const card = screen.getByRole('region', { name: 'Card' });
            card.addEventListener('mousedown', onMouseDownCard);
            const trigger = screen.getByRole('button', { name: LABEL });
            await user.click(trigger);

            expect(onMouseDownCard).toHaveBeenCalledTimes(1);
        });
    });

    describe('in range mode', () => {
        it('shows the range in the trigger', () => {
            render(
                <DatePicker mode="range" aria-label={LABEL} defaultValue={{ from: JUNE_10_2030, to: JUNE_20_2030 }} />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });

            expect(trigger).toHaveTextContent('June 10 – 20, 2030');
        });

        it("doesn't open the calendar while readOnly", async () => {
            const user = userEvent.setup();
            render(<DatePicker mode="range" aria-label={LABEL} readOnly />);

            const trigger = screen.getByRole('button', { name: LABEL });

            await user.click(trigger);

            const calendar = screen.queryByRole('grid');

            expect(calendar).not.toBeInTheDocument();
        });

        it('shows a range across months in the trigger', () => {
            render(
                <DatePicker mode="range" aria-label={LABEL} defaultValue={{ from: JUNE_15_2030, to: JULY_2_2030 }} />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });

            expect(trigger).toHaveTextContent('June 15 – July 2, 2030');
        });

        it('shows the start date alone in the trigger without an end date', () => {
            render(<DatePicker mode="range" aria-label={LABEL} defaultValue={{ from: JUNE_10_2030 }} />);

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });

            expect(trigger).toHaveTextContent(/^June 10, 2030$/);
        });

        it("doesn't choose a disabled day that is clicked", async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <DatePicker
                    mode="range"
                    aria-label={LABEL}
                    defaultValue={{ from: JUNE_10_2030 }}
                    disabledDays={JUNE_20_2030}
                    onValueChange={onValueChange}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const disabledDay = await screen.findByRole('button', { name: /June 20th, 2030/ });
            await user.click(disabledDay);

            expect(disabledDay).toBeDisabled();
            expect(onValueChange).not.toHaveBeenCalled();
        });

        it('disables its disabled days alongside maxDate', async () => {
            const user = userEvent.setup();
            render(
                <DatePicker
                    mode="range"
                    aria-label={LABEL}
                    defaultValue={{ from: JUNE_10_2030 }}
                    maxDate={JUNE_20_2030}
                    disabledDays={JUNE_15_2030}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const dayAfterMaxDate = await screen.findByRole('button', { name: /June 21st, 2030/ });
            const disabledDay = screen.getByRole('button', { name: /June 15th, 2030/ });

            expect(dayAfterMaxDate).toBeDisabled();
            expect(disabledDay).toBeDisabled();
        });

        it('lets the range span a disabled day', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <DatePicker
                    mode="range"
                    aria-label={LABEL}
                    defaultValue={{ from: JUNE_10_2030 }}
                    disabledDays={JUNE_15_2030}
                    onValueChange={onValueChange}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const day = await screen.findByRole('button', { name: /June 20th, 2030/ });
            await user.click(day);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith({ from: JUNE_10_2030, to: JUNE_20_2030 });
        });

        it('starts a new range on a click past a disabled day with excludeDisabled', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <DatePicker
                    mode="range"
                    aria-label={LABEL}
                    defaultValue={{ from: JUNE_10_2030 }}
                    disabledDays={JUNE_15_2030}
                    excludeDisabled
                    onValueChange={onValueChange}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const day = await screen.findByRole('button', { name: /June 20th, 2030/ });
            await user.click(day);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith({ from: JUNE_20_2030, to: undefined });
        });

        it('disables the days that would make the range longer than maxDays', async () => {
            const user = userEvent.setup();
            render(<DatePicker mode="range" aria-label={LABEL} defaultValue={{ from: JUNE_10_2030 }} maxDays={7} />);

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const lastDay = await screen.findByRole('button', { name: /June 16th, 2030/ });
            const tooLateDay = screen.getByRole('button', { name: /June 17th, 2030/ });

            expect(lastDay).toBeEnabled();
            expect(tooLateDay).toBeDisabled();
        });

        it('reports a range of maxDays', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <DatePicker
                    mode="range"
                    aria-label={LABEL}
                    defaultValue={{ from: JUNE_10_2030 }}
                    maxDays={7}
                    onValueChange={onValueChange}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const lastDay = await screen.findByRole('button', { name: /June 16th, 2030/ });
            await user.click(lastDay);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith({ from: JUNE_10_2030, to: JUNE_16_2030 });
        });

        it('disables the days that would make the range shorter than minDays', async () => {
            const user = userEvent.setup();
            render(<DatePicker mode="range" aria-label={LABEL} defaultValue={{ from: JUNE_10_2030 }} minDays={3} />);

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const tooEarlyDay = await screen.findByRole('button', { name: /June 11th, 2030/ });
            const firstDay = screen.getByRole('button', { name: /June 12th, 2030/ });

            expect(tooEarlyDay).toBeDisabled();
            expect(firstDay).toBeEnabled();
        });

        it('reports a range of minDays', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <DatePicker
                    mode="range"
                    aria-label={LABEL}
                    defaultValue={{ from: JUNE_10_2030 }}
                    minDays={3}
                    onValueChange={onValueChange}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const firstDay = await screen.findByRole('button', { name: /June 12th, 2030/ });
            await user.click(firstDay);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith({ from: JUNE_10_2030, to: JUNE_12_2030 });
        });

        it('reports a two-day range with a minDays of 2', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <DatePicker
                    mode="range"
                    aria-label={LABEL}
                    defaultValue={{ from: JUNE_10_2030 }}
                    minDays={2}
                    onValueChange={onValueChange}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const nextDay = await screen.findByRole('button', { name: /June 11th, 2030/ });
            await user.click(nextDay);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith({ from: JUNE_10_2030, to: new Date(2030, 5, 11) });
        });

        it("doesn't make a one-day range when the start date is clicked again with minDays", async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <DatePicker
                    mode="range"
                    aria-label={LABEL}
                    defaultValue={{ from: JUNE_10_2030 }}
                    minDays={3}
                    onValueChange={onValueChange}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const startDay = await screen.findByRole('button', { name: /June 10th, 2030/ });
            await user.click(startDay);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith(null);
        });

        it('starts a new range on a click on a complete range with maxDays', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <DatePicker
                    mode="range"
                    aria-label={LABEL}
                    defaultValue={{ from: JUNE_10_2030, to: JUNE_12_2030 }}
                    maxDays={7}
                    onValueChange={onValueChange}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const day = await screen.findByRole('button', { name: /June 20th, 2030/ });
            await user.click(day);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith({ from: JUNE_20_2030, to: undefined });
        });

        it('reports the range when two days are chosen', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <DatePicker
                    mode="range"
                    aria-label={LABEL}
                    defaultValue={{ from: JUNE_10_2030 }}
                    onValueChange={onValueChange}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const day = await screen.findByRole('button', { name: /June 20th, 2030/ });
            await user.click(day);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith({ from: JUNE_10_2030, to: JUNE_20_2030 });
        });

        it('keeps the calendar open when the range is complete', async () => {
            const user = userEvent.setup();
            render(<DatePicker mode="range" aria-label={LABEL} defaultValue={{ from: JUNE_10_2030 }} />);

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const day = await screen.findByRole('button', { name: /June 20th, 2030/ });
            await user.click(day);
            const calendar = screen.queryByRole('grid');

            expect(calendar).toBeInTheDocument();
        });

        it('reports null when the clear button is clicked', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <DatePicker
                    mode="range"
                    aria-label={LABEL}
                    defaultValue={{ from: JUNE_10_2030, to: JUNE_20_2030 }}
                    onValueChange={onValueChange}
                />,
            );

            const clearButton = screen.getByRole('button', { name: t('clearButton.label') });
            await user.click(clearButton);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith(null);
        });

        it('hides the clear button when not clearable', () => {
            render(
                <DatePicker
                    mode="range"
                    aria-label={LABEL}
                    clearable={false}
                    defaultValue={{ from: JUNE_10_2030, to: JUNE_20_2030 }}
                />,
            );

            const clearButton = screen.queryByRole('button', { name: t('clearButton.label') });

            expect(clearButton).not.toBeInTheDocument();
        });

        it('reports null when a one-day range is clicked again', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <DatePicker
                    mode="range"
                    aria-label={LABEL}
                    defaultValue={{ from: JUNE_10_2030, to: JUNE_10_2030 }}
                    onValueChange={onValueChange}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const day = await screen.findByRole('button', { name: /June 10th, 2030/ });
            await user.click(day);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith(null);
        });

        it('hides the clear button without a chosen range', () => {
            render(<DatePicker mode="range" aria-label={LABEL} />);

            const clearButton = screen.queryByRole('button', { name: t('clearButton.label') });

            expect(clearButton).not.toBeInTheDocument();
        });

        it('submits the start and end under its name with -from and -to', () => {
            render(
                <form aria-label="Event">
                    <DatePicker
                        mode="range"
                        aria-label={LABEL}
                        name="date"
                        defaultValue={{ from: JUNE_10_2030, to: JUNE_20_2030 }}
                    />
                </form>,
            );

            const form = screen.getByRole<HTMLFormElement>('form', { name: 'Event' });
            const formData = new FormData(form);

            expect([...formData]).toEqual([
                ['date-from', '2030-06-10'],
                ['date-to', '2030-06-20'],
            ]);
        });

        it('submits an empty end with only a start date', () => {
            render(
                <form aria-label="Event">
                    <DatePicker mode="range" aria-label={LABEL} name="date" defaultValue={{ from: JUNE_10_2030 }} />
                </form>,
            );

            const form = screen.getByRole<HTMLFormElement>('form', { name: 'Event' });
            const formData = new FormData(form);

            expect([...formData]).toEqual([
                ['date-from', '2030-06-10'],
                ['date-to', ''],
            ]);
        });

        it('submits an empty start and end without a range', () => {
            render(
                <form aria-label="Event">
                    <DatePicker mode="range" aria-label={LABEL} name="date" />
                </form>,
            );

            const form = screen.getByRole<HTMLFormElement>('form', { name: 'Event' });
            const formData = new FormData(form);

            expect([...formData]).toEqual([
                ['date-from', ''],
                ['date-to', ''],
            ]);
        });

        it('submits nothing without a name', () => {
            render(
                <form aria-label="Event">
                    <DatePicker
                        mode="range"
                        aria-label={LABEL}
                        defaultValue={{ from: JUNE_10_2030, to: JUNE_20_2030 }}
                    />
                </form>,
            );

            const form = screen.getByRole<HTMLFormElement>('form', { name: 'Event' });
            const formData = new FormData(form);

            expect([...formData]).toEqual([]);
        });

        it("gives its Form's onFormSubmit the start and end date, separated by a slash", async () => {
            const user = userEvent.setup();
            const onFormSubmit = jest.fn();
            render(
                <Form onFormSubmit={onFormSubmit}>
                    <FormField
                        label={LABEL}
                        control={
                            <DatePicker
                                mode="range"
                                name="date"
                                defaultValue={{ from: JUNE_10_2030, to: JUNE_20_2030 }}
                            />
                        }
                    />
                    <button type="submit">Submit</button>
                </Form>,
            );

            const submitButton = screen.getByRole('button', { name: 'Submit' });
            await user.click(submitButton);

            expect(onFormSubmit).toHaveBeenCalledTimes(1);
            expect(onFormSubmit).toHaveBeenCalledWith({ date: '2030-06-10/2030-06-20' }, expect.anything());
        });

        it("gives its Form's onFormSubmit an empty text without a range", async () => {
            const user = userEvent.setup();
            const onFormSubmit = jest.fn();
            render(
                <Form onFormSubmit={onFormSubmit}>
                    <FormField label={LABEL} control={<DatePicker mode="range" name="date" />} />
                    <button type="submit">Submit</button>
                </Form>,
            );

            const submitButton = screen.getByRole('button', { name: 'Submit' });
            await user.click(submitButton);

            expect(onFormSubmit).toHaveBeenCalledTimes(1);
            expect(onFormSubmit).toHaveBeenCalledWith({ date: '' }, expect.anything());
        });

        it("gives its Form's onFormSubmit the start date alone without an end date", async () => {
            const user = userEvent.setup();
            const onFormSubmit = jest.fn();
            render(
                <Form onFormSubmit={onFormSubmit}>
                    <FormField
                        label={LABEL}
                        control={<DatePicker mode="range" name="date" defaultValue={{ from: JUNE_10_2030 }} />}
                    />
                    <button type="submit">Submit</button>
                </Form>,
            );

            const submitButton = screen.getByRole('button', { name: 'Submit' });
            await user.click(submitButton);

            expect(onFormSubmit).toHaveBeenCalledTimes(1);
            expect(onFormSubmit).toHaveBeenCalledWith({ date: '2030-06-10' }, expect.anything());
        });

        it("gives its Form's onFormSubmit the range chosen after the first render", async () => {
            const user = userEvent.setup();
            const onFormSubmit = jest.fn();
            render(
                <Form onFormSubmit={onFormSubmit}>
                    <FormField
                        label={LABEL}
                        control={<DatePicker mode="range" name="date" defaultValue={{ from: JUNE_10_2030 }} />}
                    />
                    <button type="submit">Submit</button>
                </Form>,
            );

            const trigger = screen.getByRole('button', { name: /Date/ });
            await user.click(trigger);
            const day = await screen.findByRole('button', { name: /June 20th, 2030/ });
            await user.click(day);
            await user.keyboard('{Escape}');
            const submitButton = screen.getByRole('button', { name: 'Submit' });
            await user.click(submitButton);

            expect(onFormSubmit).toHaveBeenCalledTimes(1);
            expect(onFormSubmit).toHaveBeenCalledWith({ date: '2030-06-10/2030-06-20' }, expect.anything());
        });

        it("doesn't call its Form's onFormSubmit while required with only a start date", async () => {
            const user = userEvent.setup();
            const onFormSubmit = jest.fn();
            render(
                <Form onFormSubmit={onFormSubmit}>
                    <FormField
                        label={LABEL}
                        control={<DatePicker mode="range" name="date" defaultValue={{ from: JUNE_10_2030 }} required />}
                    />
                    <button type="submit">Submit</button>
                </Form>,
            );

            const submitButton = screen.getByRole('button', { name: 'Submit' });
            await user.click(submitButton);

            expect(onFormSubmit).not.toHaveBeenCalled();
        });

        it("removes its Form's error once the range is complete", async () => {
            const user = userEvent.setup();
            render(
                <Form errors={{ date: 'Choose a period.' }}>
                    <FormField
                        label={LABEL}
                        control={<DatePicker mode="range" name="date" defaultValue={{ from: JUNE_10_2030 }} />}
                    />
                </Form>,
            );

            const trigger = screen.getByRole('button', { name: /Date/ });
            const errorMessage = screen.getByText('Choose a period.');
            await user.click(trigger);
            const day = await screen.findByRole('button', { name: /June 20th, 2030/ });
            await user.click(day);

            expect(errorMessage).not.toBeInTheDocument();
        });
    });

    describe('in multiple mode', () => {
        it('lists the chosen dates in the trigger', () => {
            render(
                <DatePicker
                    mode="multiple"
                    aria-label={LABEL}
                    defaultValue={[JUNE_10_2030, JUNE_15_2030, JUNE_20_2030]}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });

            expect(trigger).toHaveTextContent('June 10, 2030, June 15, 2030, and June 20, 2030');
        });

        it("doesn't open the calendar while readOnly", async () => {
            const user = userEvent.setup();
            render(<DatePicker mode="multiple" aria-label={LABEL} readOnly />);

            const trigger = screen.getByRole('button', { name: LABEL });

            await user.click(trigger);

            const calendar = screen.queryByRole('grid');

            expect(calendar).not.toBeInTheDocument();
        });

        it('counts the chosen dates with showCount', () => {
            render(
                <DatePicker mode="multiple" showCount aria-label={LABEL} defaultValue={[JUNE_10_2030, JUNE_15_2030]} />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });

            expect(trigger).toHaveTextContent(new RegExp(`^${t('datePicker.countLabel.plural', { count: 2 })}$`));
        });

        it('counts one chosen date in the singular with showCount', () => {
            render(<DatePicker mode="multiple" showCount aria-label={LABEL} defaultValue={[JUNE_10_2030]} />);

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });

            expect(trigger).toHaveTextContent(new RegExp(`^${t('datePicker.countLabel.singular', { count: 1 })}$`));
        });

        it('counts with its own countLabel', () => {
            render(
                <DatePicker
                    mode="multiple"
                    showCount
                    countLabel={({ count }) => `${count} ${count === 1 ? 'day' : 'days'}`}
                    aria-label={LABEL}
                    defaultValue={[JUNE_10_2030, JUNE_15_2030]}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });

            expect(trigger).toHaveTextContent(/^2 days$/);
        });

        it('shows the placeholder without chosen dates', () => {
            render(<DatePicker mode="multiple" showCount aria-label={LABEL} placeholder={PLACEHOLDER} />);

            const trigger = screen.getByRole('button', { name: LABEL });

            expect(trigger).toHaveTextContent(PLACEHOLDER);
        });

        it('submits each chosen date under its name', () => {
            render(
                <form aria-label="Event">
                    <DatePicker
                        mode="multiple"
                        aria-label={LABEL}
                        name="date"
                        defaultValue={[JUNE_10_2030, JUNE_20_2030]}
                    />
                </form>,
            );

            const form = screen.getByRole<HTMLFormElement>('form', { name: 'Event' });
            const formData = new FormData(form);

            expect([...formData]).toEqual([
                ['date', '2030-06-10'],
                ['date', '2030-06-20'],
            ]);
        });

        it('submits one empty value under its name without chosen dates', () => {
            render(
                <form aria-label="Event">
                    <DatePicker mode="multiple" aria-label={LABEL} name="date" />
                </form>,
            );

            const form = screen.getByRole<HTMLFormElement>('form', { name: 'Event' });
            const formData = new FormData(form);

            expect([...formData]).toEqual([['date', '']]);
        });

        it('submits nothing without a name', () => {
            render(
                <form aria-label="Event">
                    <DatePicker mode="multiple" aria-label={LABEL} defaultValue={[JUNE_10_2030]} />
                </form>,
            );

            const form = screen.getByRole<HTMLFormElement>('form', { name: 'Event' });
            const formData = new FormData(form);

            expect([...formData]).toEqual([]);
        });

        it("gives its Form's onFormSubmit the chosen dates, separated by commas", async () => {
            const user = userEvent.setup();
            const onFormSubmit = jest.fn();
            render(
                <Form onFormSubmit={onFormSubmit}>
                    <FormField
                        label={LABEL}
                        control={<DatePicker mode="multiple" name="date" defaultValue={[JUNE_10_2030, JUNE_20_2030]} />}
                    />
                    <button type="submit">Submit</button>
                </Form>,
            );

            const submitButton = screen.getByRole('button', { name: 'Submit' });
            await user.click(submitButton);

            expect(onFormSubmit).toHaveBeenCalledTimes(1);
            expect(onFormSubmit).toHaveBeenCalledWith({ date: '2030-06-10,2030-06-20' }, expect.anything());
        });

        it("gives its Form's onFormSubmit an empty text without dates", async () => {
            const user = userEvent.setup();
            const onFormSubmit = jest.fn();
            render(
                <Form onFormSubmit={onFormSubmit}>
                    <FormField label={LABEL} control={<DatePicker mode="multiple" name="date" />} />
                    <button type="submit">Submit</button>
                </Form>,
            );

            const submitButton = screen.getByRole('button', { name: 'Submit' });
            await user.click(submitButton);

            expect(onFormSubmit).toHaveBeenCalledTimes(1);
            expect(onFormSubmit).toHaveBeenCalledWith({ date: '' }, expect.anything());
        });

        it("gives its Form's onFormSubmit the dates chosen after the first render", async () => {
            const user = userEvent.setup();
            const onFormSubmit = jest.fn();
            render(
                <Form onFormSubmit={onFormSubmit}>
                    <FormField
                        label={LABEL}
                        control={<DatePicker mode="multiple" name="date" defaultValue={[JUNE_10_2030]} />}
                    />
                    <button type="submit">Submit</button>
                </Form>,
            );

            const trigger = screen.getByRole('button', { name: /Date/ });
            await user.click(trigger);
            const day = await screen.findByRole('button', { name: /June 20th, 2030/ });
            await user.click(day);
            await user.keyboard('{Escape}');
            const submitButton = screen.getByRole('button', { name: 'Submit' });
            await user.click(submitButton);

            expect(onFormSubmit).toHaveBeenCalledTimes(1);
            expect(onFormSubmit).toHaveBeenCalledWith({ date: '2030-06-10,2030-06-20' }, expect.anything());
        });

        it("removes its Form's error once a date is chosen", async () => {
            const user = userEvent.setup();
            render(
                <Form errors={{ date: 'Choose your dates.' }}>
                    <FormField
                        label={LABEL}
                        control={<DatePicker mode="multiple" name="date" defaultValue={[JUNE_10_2030]} />}
                    />
                </Form>,
            );

            const trigger = screen.getByRole('button', { name: /Date/ });
            const errorMessage = screen.getByText('Choose your dates.');
            await user.click(trigger);
            const day = await screen.findByRole('button', { name: /June 20th, 2030/ });
            await user.click(day);

            expect(errorMessage).not.toBeInTheDocument();
        });

        it("doesn't choose a disabled day that is clicked", async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <DatePicker
                    mode="multiple"
                    aria-label={LABEL}
                    defaultValue={[JUNE_10_2030]}
                    disabledDays={JUNE_20_2030}
                    onValueChange={onValueChange}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const disabledDay = await screen.findByRole('button', { name: /June 20th, 2030/ });
            await user.click(disabledDay);

            expect(disabledDay).toBeDisabled();
            expect(onValueChange).not.toHaveBeenCalled();
        });

        it('disables its disabled days alongside maxDate', async () => {
            const user = userEvent.setup();
            render(
                <DatePicker
                    mode="multiple"
                    aria-label={LABEL}
                    defaultValue={[JUNE_10_2030]}
                    maxDate={JUNE_20_2030}
                    disabledDays={JUNE_15_2030}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const dayAfterMaxDate = await screen.findByRole('button', { name: /June 21st, 2030/ });
            const disabledDay = screen.getByRole('button', { name: /June 15th, 2030/ });

            expect(dayAfterMaxDate).toBeDisabled();
            expect(disabledDay).toBeDisabled();
        });

        it('disables the days that are not chosen once maxDays dates are chosen', async () => {
            const user = userEvent.setup();
            render(
                <DatePicker
                    mode="multiple"
                    aria-label={LABEL}
                    defaultValue={[JUNE_10_2030, JUNE_20_2030]}
                    maxDays={2}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const unchosenDay = await screen.findByRole('button', { name: /June 15th, 2030/ });
            const chosenDay = screen.getByRole('button', { name: /June 10th, 2030/ });

            expect(unchosenDay).toBeDisabled();
            expect(chosenDay).toBeEnabled();
        });

        it('enables the other days again once a date is taken off below maxDays', async () => {
            const user = userEvent.setup();
            render(
                <DatePicker
                    mode="multiple"
                    aria-label={LABEL}
                    defaultValue={[JUNE_10_2030, JUNE_20_2030]}
                    maxDays={2}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const chosenDay = await screen.findByRole('button', { name: /June 10th, 2030/ });
            await user.click(chosenDay);
            const unchosenDay = screen.getByRole('button', { name: /June 15th, 2030/ });

            expect(unchosenDay).toBeEnabled();
        });

        it("doesn't take a date off below minDays", async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <DatePicker
                    mode="multiple"
                    aria-label={LABEL}
                    defaultValue={[JUNE_10_2030, JUNE_20_2030]}
                    minDays={2}
                    onValueChange={onValueChange}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const chosenDay = await screen.findByRole('button', { name: /June 10th, 2030/ });
            await user.click(chosenDay);

            expect(onValueChange).not.toHaveBeenCalled();
        });

        it('adds a chosen day to the dates', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <DatePicker
                    mode="multiple"
                    aria-label={LABEL}
                    defaultValue={[JUNE_10_2030]}
                    onValueChange={onValueChange}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const day = await screen.findByRole('button', { name: /June 20th, 2030/ });
            await user.click(day);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith([JUNE_10_2030, JUNE_20_2030]);
        });

        it('keeps the calendar open when a day is chosen', async () => {
            const user = userEvent.setup();
            render(<DatePicker mode="multiple" aria-label={LABEL} defaultValue={[JUNE_10_2030]} />);

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const day = await screen.findByRole('button', { name: /June 20th, 2030/ });
            await user.click(day);
            const calendar = screen.queryByRole('grid');

            expect(calendar).toBeInTheDocument();
        });

        it('reports an empty list when the last chosen day is clicked again', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <DatePicker
                    mode="multiple"
                    aria-label={LABEL}
                    defaultValue={[JUNE_10_2030]}
                    onValueChange={onValueChange}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const day = await screen.findByRole('button', { name: /June 10th, 2030/ });
            await user.click(day);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith([]);
        });

        it('keeps the last chosen day when it is clicked again and not clearable', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <DatePicker
                    mode="multiple"
                    aria-label={LABEL}
                    clearable={false}
                    defaultValue={[JUNE_10_2030]}
                    onValueChange={onValueChange}
                />,
            );

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const day = await screen.findByRole('button', { name: /June 10th, 2030/ });
            await user.click(day);

            expect(onValueChange).not.toHaveBeenCalledWith([]);
        });

        it('reports an empty list when the clear button is clicked', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <DatePicker
                    mode="multiple"
                    aria-label={LABEL}
                    defaultValue={[JUNE_10_2030]}
                    onValueChange={onValueChange}
                />,
            );

            const clearButton = screen.getByRole('button', { name: t('clearButton.label') });
            await user.click(clearButton);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith([]);
        });

        it('marks each chosen day with the selected class', async () => {
            const user = userEvent.setup();
            render(<DatePicker mode="multiple" aria-label={LABEL} defaultValue={[JUNE_10_2030, JUNE_20_2030]} />);

            const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });
            await user.click(trigger);
            const days = await screen.findAllByRole('gridcell', { selected: true });

            expect(days).toHaveLength(2);
        });
    });

    describe.each([
        { mode: 'single', datePicker: <DatePicker name="date" defaultValue={JUNE_15_2030} disabled /> },
        {
            mode: 'multiple',
            datePicker: <DatePicker mode="multiple" name="date" defaultValue={[JUNE_15_2030]} disabled />,
        },
        {
            mode: 'range',
            datePicker: (
                <DatePicker mode="range" name="date" defaultValue={{ from: JUNE_10_2030, to: JUNE_15_2030 }} disabled />
            ),
        },
    ])('disabled in $mode mode', ({ datePicker }) => {
        it('submits nothing', () => {
            render(<form aria-label="Event">{datePicker}</form>);

            const form = screen.getByRole<HTMLFormElement>('form');

            expect([...new FormData(form)]).toEqual([]);
        });

        it('hides the clear button', () => {
            render(datePicker);

            const clearButton = screen.queryByRole('button', { name: t('clearButton.label') });

            expect(clearButton).not.toBeInTheDocument();
        });
    });

    it.each([
        { mode: 'single', datePicker: <DatePicker name="date" required /> },
        { mode: 'multiple', datePicker: <DatePicker mode="multiple" name="date" required /> },
        { mode: 'range', datePicker: <DatePicker mode="range" name="date" required /> },
    ])('blocks its form while required and empty in $mode mode', ({ datePicker }) => {
        render(<form aria-label="Event">{datePicker}</form>);

        const form = screen.getByRole<HTMLFormElement>('form');

        expect(form.checkValidity()).toBe(false);
    });

    it('blocks its form while required with only a start date in range mode', () => {
        render(
            <form aria-label="Event">
                <DatePicker mode="range" name="date" defaultValue={{ from: JUNE_10_2030 }} required />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form');

        expect(form.checkValidity()).toBe(false);
    });

    it.each([
        { mode: 'single', datePicker: <DatePicker name="date" defaultValue={JUNE_10_2030} required /> },
        {
            mode: 'multiple',
            datePicker: <DatePicker mode="multiple" name="date" defaultValue={[JUNE_10_2030]} required />,
        },
        {
            mode: 'range',
            datePicker: (
                <DatePicker mode="range" name="date" defaultValue={{ from: JUNE_10_2030, to: JUNE_20_2030 }} required />
            ),
        },
    ])('lets its form submit while required and chosen in $mode mode', ({ datePicker }) => {
        render(<form aria-label="Event">{datePicker}</form>);

        const form = screen.getByRole<HTMLFormElement>('form');

        expect(form.checkValidity()).toBe(true);
    });

    it.each([
        { mode: 'multiple', datePicker: <DatePicker mode="multiple" name="date" required disabled /> },
        { mode: 'range', datePicker: <DatePicker mode="range" name="date" required disabled /> },
    ])('leaves a disabled, required one out of form validation in $mode mode', ({ datePicker }) => {
        render(<form aria-label="Event">{datePicker}</form>);

        const form = screen.getByRole<HTMLFormElement>('form');

        expect(form.checkValidity()).toBe(true);
    });

    it('is described by its own aria-describedby', () => {
        render(
            <>
                <p id="date-hint">Pick the day of your event.</p>
                <DatePicker aria-describedby="date-hint" />
            </>,
        );

        const trigger = screen.getByRole('button');

        expect(trigger).toHaveAccessibleDescription('Pick the day of your event.');
    });

    it('is invalid with its own aria-invalid', () => {
        render(<DatePicker aria-invalid />);

        const trigger = screen.getByRole('button');

        expect(trigger).toHaveAttribute('aria-invalid', 'true');
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <DatePicker aria-label={LABEL} />
                <DatePicker aria-label={LABEL} disabled />
                <Field.Root invalid>
                    <DatePicker aria-label={LABEL} />
                </Field.Root>
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });

    it.each(['single', 'multiple', 'range'] as const)(
        'has no accessibility violations while open in %s mode',
        async mode => {
            render(<DatePicker aria-label={LABEL} mode={mode} defaultOpen />);

            const results = await runAxe();

            expect(results).toHaveNoViolations();
        },
    );

    it('has no accessibility violations while open with dropdowns', async () => {
        render(<DatePicker aria-label={LABEL} captionLayout="dropdown" defaultOpen />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
