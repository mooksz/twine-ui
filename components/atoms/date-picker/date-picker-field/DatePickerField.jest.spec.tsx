// Generated from DatePickerField.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { type ComponentProps, createRef } from 'react';
import { t } from '@/dictionary/dictionary';
import { DatePickerField } from './DatePickerField';
import css from './DatePickerField.module.scss';

const LABEL = 'Date';
const PLACEHOLDER = 'Choose a date';
const JUNE_10_2030 = new Date(2030, 5, 10);
const JUNE_15_2030 = new Date(2030, 5, 15);
const JUNE_20_2030 = new Date(2030, 5, 20);

type TestFieldProps = Partial<ComponentProps<typeof DatePickerField>>;

function TestField(props: Readonly<TestFieldProps>) {
    return (
        <DatePickerField
            open={false}
            onOpenChange={jest.fn()}
            triggerRef={createRef()}
            showClearButton={false}
            onClear={jest.fn()}
            defaultMonth={JUNE_15_2030}
            disabledDays={[]}
            dayPickerProps={{ mode: 'single', selected: undefined }}
            triggerProps={{ 'aria-label': LABEL }}
            {...props}
        />
    );
}

describe('DatePickerField', () => {
    it('shows its formatted value in the trigger', () => {
        render(<TestField formattedValue="June 15, 2030" />);

        const trigger = screen.getByRole('button', { name: LABEL });

        expect(trigger).toHaveTextContent('June 15, 2030');
    });

    it('shows the placeholder in the trigger without a formatted value', () => {
        render(<TestField placeholder={PLACEHOLDER} />);

        const trigger = screen.getByRole('button', { name: LABEL });

        expect(trigger).toHaveTextContent(PLACEHOLDER);
    });

    it('shows the dictionary placeholder without one of its own', () => {
        render(<TestField />);

        const trigger = screen.getByRole('button', { name: LABEL });

        expect(trigger).toHaveTextContent(t('datePicker.placeholder'));
    });

    it('leaves the validation input nameless and empty by default', () => {
        render(<TestField />);

        const validationInput = screen.getByRole('textbox', { hidden: true });

        expect(validationInput).not.toHaveAttribute('name');
        expect(validationInput).toHaveValue('');
    });

    it('submits the validation input value under its name with validationInputInFormData', () => {
        render(
            <form aria-label="Event">
                <TestField validationInputName="date" validationInputInFormData validationInputValue="2030-06-15" />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form', { name: 'Event' });
        const formData = new FormData(form);

        expect([...formData]).toEqual([['date', '2030-06-15']]);
    });

    it("doesn't submit the validation input without validationInputInFormData", () => {
        render(
            <form aria-label="Event">
                <TestField validationInputName="date" validationInputValue="2030-06-10,2030-06-20" />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form', { name: 'Event' });
        const formData = new FormData(form);

        expect([...formData]).toEqual([]);
    });

    it('submits each value input', () => {
        render(
            <form aria-label="Event">
                <TestField
                    valueInputs={[
                        { name: 'date-from', value: '2030-06-10' },
                        { name: 'date-to', value: '2030-06-20' },
                    ]}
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

    it('submits nothing while disabled', () => {
        render(
            <form aria-label="Event">
                <TestField
                    disabled
                    validationInputName="date"
                    validationInputInFormData
                    validationInputValue="2030-06-15"
                    valueInputs={[{ name: 'dates', value: '2030-06-15' }]}
                />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form', { name: 'Event' });
        const formData = new FormData(form);

        expect([...formData]).toEqual([]);
    });

    it('shows the clear button with showClearButton', () => {
        render(<TestField showClearButton />);

        const clearButton = screen.queryByRole('button', { name: t('clearButton.label') });

        expect(clearButton).toBeInTheDocument();
    });

    it('calls onClear when the clear button is clicked', async () => {
        const user = userEvent.setup();
        const onClear = jest.fn();
        render(<TestField showClearButton onClear={onClear} />);

        const clearButton = screen.getByRole('button', { name: t('clearButton.label') });
        await user.click(clearButton);

        expect(onClear).toHaveBeenCalledTimes(1);
    });

    it('makes room for the clear button in the trigger', () => {
        render(<TestField showClearButton />);

        const trigger = screen.getByRole('button', { name: LABEL });

        expect(trigger).toHaveClass(css['has-clear-button']);
    });

    it('calls onOpenChange when the trigger is clicked', async () => {
        const user = userEvent.setup();
        const onOpenChange = jest.fn();
        render(<TestField onOpenChange={onOpenChange} />);

        const trigger = screen.getByRole('button', { name: LABEL });
        await user.click(trigger);

        expect(onOpenChange).toHaveBeenCalledWith(true, expect.anything());
    });

    it('opens the calendar on the default month', () => {
        render(<TestField open />);

        const calendar = screen.getByRole('grid');

        expect(calendar).toHaveAccessibleName('June 2030');
    });

    it('points the previous month button with a left chevron', () => {
        render(<TestField open />);

        const previousMonthButton = screen.getByRole('button', { name: 'Go to the Previous Month' });
        const chevron = previousMonthButton.firstElementChild;

        expect(chevron).toHaveAttribute('data-orientation', 'left');
    });

    it('marks a chosen day with its own selected class', () => {
        render(<TestField open dayPickerProps={{ mode: 'single', selected: JUNE_15_2030 }} />);

        const chosenDay = screen.getByRole('gridcell', { name: '15' });

        expect(chosenDay).toHaveClass(css.selected);
    });

    it('marks the days inside a range with the range-middle class', () => {
        render(
            <TestField open dayPickerProps={{ mode: 'range', selected: { from: JUNE_10_2030, to: JUNE_20_2030 } }} />,
        );

        const day = screen.getByRole('gridcell', { name: '15' });

        expect(day).toHaveClass(css['range-middle']);
    });

    describe('calendar options', () => {
        it('shows the week numbers with showWeekNumber', () => {
            render(<TestField open calendarProps={{ showWeekNumber: true }} />);

            const weekNumbers = screen.getAllByRole('rowheader');

            expect(weekNumbers).toHaveLength(5);
            expect(weekNumbers[0]).toHaveTextContent('22');
        });

        it('gives the week numbers and their header their own classes', () => {
            render(<TestField open calendarProps={{ showWeekNumber: true }} />);

            const [weekNumber] = screen.getAllByRole('rowheader');
            const [weekNumberHeader] = screen.getAllByRole('columnheader', { hidden: true });

            expect(weekNumber).toHaveClass(css['week-number']);
            expect(weekNumberHeader).toHaveClass(css['week-number-header']);
        });

        it('shows no week numbers by default', () => {
            render(<TestField open />);

            const weekNumbers = screen.queryAllByRole('rowheader');

            expect(weekNumbers).toHaveLength(0);
        });

        it('shows six weeks with fixedWeeks', () => {
            render(<TestField open calendarProps={{ fixedWeeks: true }} />);

            const calendar = screen.getByRole('grid');
            const rows = within(calendar).getAllByRole('row');

            expect(rows).toHaveLength(6);
        });

        it("shows only the month's own weeks by default", () => {
            render(<TestField open />);

            const calendar = screen.getByRole('grid');
            const rows = within(calendar).getAllByRole('row');

            expect(rows).toHaveLength(5);
        });

        it('shows the days of the previous month with showOutsideDays', () => {
            render(<TestField open calendarProps={{ showOutsideDays: true }} />);

            const outsideDay = screen.getByRole('button', { name: /May 31st, 2030/ });

            expect(outsideDay).toBeInTheDocument();
        });

        it('gives the days of another month their own class', () => {
            render(<TestField open calendarProps={{ showOutsideDays: true }} />);

            const outsideDay = screen.getByRole('gridcell', { name: '31' });

            expect(outsideDay).toHaveClass(css.outside);
        });

        it('hides the days of another month by default', () => {
            render(<TestField open />);

            const outsideDay = screen.queryByRole('button', { name: /May 31st, 2030/ });

            expect(outsideDay).not.toBeInTheDocument();
        });

        it('shows two months with a numberOfMonths of 2', () => {
            render(<TestField open calendarProps={{ numberOfMonths: 2 }} />);

            const [firstMonth, secondMonth] = screen.getAllByRole('grid');

            expect(firstMonth).toHaveAccessibleName('June 2030');
            expect(secondMonth).toHaveAccessibleName('July 2030');
        });

        it('puts the months in an element with its own class', () => {
            render(<TestField open calendarProps={{ numberOfMonths: 2 }} />);

            const [firstMonth] = screen.getAllByRole('grid');
            const months = firstMonth.parentElement?.parentElement;

            expect(months).toHaveClass(css.months);
        });

        it('shows the month and year as text by default', () => {
            render(<TestField open />);

            const dropdowns = screen.queryAllByRole('combobox');

            expect(dropdowns).toHaveLength(0);
        });

        it('only offers the years from startMonth up to endMonth in the year dropdown', () => {
            render(
                <TestField
                    open
                    startMonth={new Date(2029, 0, 1)}
                    endMonth={new Date(2031, 11, 31)}
                    calendarProps={{ captionLayout: 'dropdown-years' }}
                />,
            );

            const yearSelect = screen.getByRole('combobox', { name: 'Choose the Year' });
            const years = within(yearSelect)
                .getAllByRole('option')
                .map(option => option.textContent);

            expect(yearSelect).toHaveClass(css.dropdown);
            expect(years).toEqual(['2029', '2030', '2031']);
        });

        it('ends the year dropdown 10 years after a startMonth in a recent year, without an endMonth', () => {
            const thisYear = new Date().getFullYear();
            const lastYear = thisYear - 1;
            render(
                <TestField
                    open
                    defaultMonth={new Date(thisYear, 0, 1)}
                    startMonth={new Date(lastYear, 0, 1)}
                    calendarProps={{ captionLayout: 'dropdown-years' }}
                />,
            );

            const yearSelect = screen.getByRole('combobox', { name: 'Choose the Year' });
            const years = within(yearSelect)
                .getAllByRole('option')
                .map(option => option.textContent);

            expect(years).toHaveLength(11);
            expect(years[0]).toBe(String(lastYear));
            expect(years[10]).toBe(String(lastYear + 10));
        });

        it('ends the year dropdown 10 years after a startMonth in a later year, without an endMonth', () => {
            const nextYear = new Date().getFullYear() + 1;
            const startMonth = new Date(nextYear, 5, 1);
            render(
                <TestField
                    open
                    defaultMonth={startMonth}
                    startMonth={startMonth}
                    calendarProps={{ captionLayout: 'dropdown' }}
                />,
            );

            const calendar = screen.getByRole('grid', { name: `June ${nextYear}` });
            const yearSelect = screen.getByRole('combobox', { name: 'Choose the Year' });
            const monthSelect = screen.getByRole('combobox', { name: 'Choose the Month' });
            const december = within(monthSelect).getByRole('option', { name: 'December' });
            const years = within(yearSelect)
                .getAllByRole('option')
                .map(option => option.textContent);

            expect(calendar).toBeInTheDocument();
            expect(yearSelect).toHaveValue(String(nextYear));
            expect(years).toHaveLength(11);
            expect(years[10]).toBe(String(nextYear + 10));
            expect(december).toBeEnabled();
        });

        it('ends the year dropdown at this year with a startMonth over 10 years ago, without an endMonth', () => {
            const thisYear = new Date().getFullYear();
            render(
                <TestField
                    open
                    defaultMonth={new Date(thisYear, 0, 1)}
                    startMonth={new Date(thisYear - 12, 0, 1)}
                    calendarProps={{ captionLayout: 'dropdown-years' }}
                />,
            );

            const yearSelect = screen.getByRole('combobox', { name: 'Choose the Year' });
            const years = within(yearSelect)
                .getAllByRole('option')
                .map(option => option.textContent);

            expect(years).toHaveLength(13);
            expect(years[0]).toBe(String(thisYear - 12));
            expect(years[12]).toBe(String(thisYear));
        });

        it('shows the footer under the calendar', () => {
            render(<TestField open calendarProps={{ footer: 'Weekends are not available.' }} />);

            const footer = screen.getByText('Weekends are not available.');

            expect(footer).toHaveAttribute('role', 'status');
            expect(footer).toHaveClass(css.footer);
        });

        it('names its popup "Calendar" by default', () => {
            render(<TestField open />);

            const popup = screen.getByRole('dialog', { name: t('datePicker.calendar') });

            expect(popup).toBeInTheDocument();
        });

        it('shows no footer by default', () => {
            render(<TestField open />);

            const statuses = screen.getAllByRole('status');

            expect(statuses).toHaveLength(1);
        });
    });
});
