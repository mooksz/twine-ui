import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { FormControlWrapper } from '@/.storybook/components/form-control-wrapper/FormControlWrapper';
import { InvalidField } from '@/.storybook/components/invalid-field/InvalidField';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { PSEUDO_STATE_PARAMETERS } from '@/.storybook/consts/pseudo-state-parameters';
import { withFormControlWrapper } from '@/.storybook/decorators/with-form-control-wrapper';
import { FormField } from '../form-field/FormField';
import { FormFieldColumn } from '../form-grid/form-field-column/FormFieldColumn';
import { FormFieldRow } from '../form-grid/form-field-row/FormFieldRow';
import { TimeInput } from '../time-input/TimeInput';
import { DatePicker } from './DatePicker';

const meta = {
    title: 'Atoms/DatePicker',
    component: DatePicker,
    args: {
        placeholder: 'Choose a date',
    },
    parameters: {
        /**
         * An open calendar renders in a portal on the page, so on the docs page each
         * story but States gets its own frame, or the calendars would pile up over
         * each other.
         */
        docs: { story: { inline: false, iframeHeight: 460 } },
    },
} satisfies Meta<typeof DatePicker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
    decorators: [withFormControlWrapper],
};

export const States: Story = {
    parameters: {
        ...PSEUDO_STATE_PARAMETERS,
        /**
         * The meta gives each story its own frame, but this one stays on the page:
         * in a frame, its forced hover and focus make the whole docs page reload over and over.
         */
        docs: { story: { inline: true } },
    },
    render: () => (
        <ExampleGroup>
            <LabeledExample label="default (placeholder)" formControl>
                <DatePicker placeholder="Choose a date" />
            </LabeledExample>
            <LabeledExample label="focus" formControl>
                <DatePicker placeholder="Choose a date" data-state="focus" />
            </LabeledExample>
            <LabeledExample label="filled" formControl>
                <DatePicker defaultValue={new Date(2030, 5, 15)} />
            </LabeledExample>
            <LabeledExample label="disabled" formControl>
                <DatePicker defaultValue={new Date(2030, 5, 15)} disabled />
            </LabeledExample>
            <LabeledExample label="read-only" formControl>
                <DatePicker defaultValue={new Date(2030, 5, 15)} readOnly />
            </LabeledExample>
            <LabeledExample label="invalid" formControl>
                <InvalidField>
                    <DatePicker placeholder="Choose a date" />
                </InvalidField>
            </LabeledExample>
        </ExampleGroup>
    ),
};

export const Open: Story = {
    render: args => (
        <>
            <StoryExplanation>
                The calendar opens on the month of the chosen date, or on this month without one, with today ringed. The
                arrow keys move between days, Page Up and Page Down between months, Home and End to the start and end of
                the week, Enter chooses a day and Escape closes the calendar.
            </StoryExplanation>
            <FormControlWrapper>
                <DatePicker {...args} />
            </FormControlWrapper>
        </>
    ),
    args: {
        defaultOpen: true,
    },
};

export const Chosen: Story = {
    decorators: [withFormControlWrapper],
    args: {
        defaultValue: new Date(2030, 5, 15),
        defaultOpen: true,
    },
};

export const MinDateAndMaxDate: Story = {
    render: args => (
        <>
            <StoryExplanation>
                minDate and maxDate disable the days outside them, and the calendar doesn&apos;t go to a month outside
                them. This one only offers 10 to 20 June 2030.
            </StoryExplanation>
            <FormControlWrapper>
                <DatePicker {...args} />
            </FormControlWrapper>
        </>
    ),
    args: {
        defaultValue: new Date(2030, 5, 15),
        minDate: new Date(2030, 5, 10),
        maxDate: new Date(2030, 5, 20),
        defaultOpen: true,
    },
};

export const DisabledDays: Story = {
    render: args => (
        <>
            <StoryExplanation>
                disabledDays disables more days than minDate and maxDate: dates, ranges (&#123; from, to &#125;),
                weekdays (&#123; dayOfWeek: [0, 6] &#125;) or a function. This one disables the weekends and 19 June
                2030.
            </StoryExplanation>
            <FormControlWrapper>
                <DatePicker {...args} />
            </FormControlWrapper>
        </>
    ),
    args: {
        defaultValue: new Date(2030, 5, 14),
        disabledDays: [{ dayOfWeek: [0, 6] }, new Date(2030, 5, 19)],
        defaultOpen: true,
    },
};

export const UnavailableDate: Story = {
    render: () => (
        <>
            <StoryExplanation>
                A chosen date on a disabled day, like a day that has been taken since it was chosen, shows an error in
                its FormField and blocks the form&apos;s submit. Choosing another day or the X removes it. In multiple
                and range mode it checks every chosen date, the start and end date of a range.
            </StoryExplanation>
            <FormFieldRow>
                <FormFieldColumn spanTablet={6}>
                    <FormField
                        label="Date"
                        control={
                            <DatePicker defaultValue={new Date(2030, 5, 15)} disabledDays={{ dayOfWeek: [0, 6] }} />
                        }
                    />
                </FormFieldColumn>
            </FormFieldRow>
        </>
    ),
};

export const Messages: Story = {
    render: () => (
        <>
            <StoryExplanation>
                messages replaces the DatePicker&apos;s own messages. Here unavailableDate says why the chosen day
                can&apos;t be chosen.
            </StoryExplanation>
            <FormFieldRow>
                <FormFieldColumn spanTablet={6}>
                    <FormField
                        label="Date"
                        control={
                            <DatePicker
                                defaultValue={new Date(2030, 5, 15)}
                                disabledDays={new Date(2030, 5, 15)}
                                messages={{ unavailableDate: 'This day is fully booked.' }}
                            />
                        }
                    />
                </FormFieldColumn>
            </FormFieldRow>
        </>
    ),
};

export const ShowWeekNumber: Story = {
    render: args => (
        <>
            <StoryExplanation>showWeekNumber adds a column with the week numbers.</StoryExplanation>
            <FormControlWrapper>
                <DatePicker {...args} />
            </FormControlWrapper>
        </>
    ),
    args: {
        defaultValue: new Date(2030, 5, 15),
        showWeekNumber: true,
        defaultOpen: true,
    },
};

export const FixedWeeks: Story = {
    parameters: {
        docs: { story: { inline: false, iframeHeight: 540 } },
    },
    render: args => (
        <>
            <StoryExplanation>
                fixedWeeks always shows six weeks, so the calendar keeps its height between months. June 2030 has five,
                so the sixth row is empty here; with showOutsideDays it shows the days of July.
            </StoryExplanation>
            <FormControlWrapper>
                <DatePicker {...args} />
            </FormControlWrapper>
        </>
    ),
    args: {
        defaultValue: new Date(2030, 5, 15),
        fixedWeeks: true,
        defaultOpen: true,
    },
};

export const ShowOutsideDays: Story = {
    render: args => (
        <>
            <StoryExplanation>
                showOutsideDays fills the empty cells with the days of the previous and next month, faded. Clicking one
                chooses it and moves the calendar to its month.
            </StoryExplanation>
            <FormControlWrapper>
                <DatePicker {...args} />
            </FormControlWrapper>
        </>
    ),
    args: {
        defaultValue: new Date(2030, 5, 15),
        showOutsideDays: true,
        defaultOpen: true,
    },
};

export const NumberOfMonths: Story = {
    render: () => (
        <>
            <StoryExplanation>
                numberOfMonths shows several months side by side, so a range into the next month needs no click forward.
                Test it with the viewport menu in the toolbar (the one that lists Phone, Phablet, Tablet, Laptop and
                Desktop): Phone stacks the months, Tablet and up show them side by side.
            </StoryExplanation>
            <FormControlWrapper>
                <DatePicker
                    mode="range"
                    aria-label="Dates"
                    placeholder="Choose a period"
                    defaultValue={{ from: new Date(2030, 5, 25), to: new Date(2030, 6, 3) }}
                    numberOfMonths={2}
                    defaultOpen
                />
            </FormControlWrapper>
        </>
    ),
};

export const MonthAndYearDropdowns: Story = {
    parameters: {
        docs: { story: { inline: false, iframeHeight: 800 } },
    },
    render: () => (
        <>
            <StoryExplanation>
                With captionLayout=&quot;dropdown&quot;, users can choose a month or a year from dropdowns.
                <br />
                <br />
                minDate is the first month/year a user can choose. Without minDate, the list starts 100 years ago.
                <br />
                <br />
                maxDate is the last month/year a user can choose. Without maxDate, the list ends 10 years from now, or
                10 years after minDate if that&apos;s later.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="no minDate or maxDate" formControl>
                    <DatePicker placeholder="Choose a date" captionLayout="dropdown" />
                </LabeledExample>
                <LabeledExample label="minDate: 1 January 2010" formControl>
                    <DatePicker placeholder="Choose a date" captionLayout="dropdown" minDate={new Date(2010, 0, 1)} />
                </LabeledExample>
                <LabeledExample label="minDate: 1 January 2030" formControl>
                    <DatePicker placeholder="Choose a date" captionLayout="dropdown" minDate={new Date(2030, 0, 1)} />
                </LabeledExample>
                <LabeledExample label="maxDate: 31 December 2035" formControl>
                    <DatePicker placeholder="Choose a date" captionLayout="dropdown" maxDate={new Date(2035, 11, 31)} />
                </LabeledExample>
                <LabeledExample label="minDate: 1 January 2030, maxDate: 31 December 2035" formControl>
                    <DatePicker
                        placeholder="Choose a date"
                        captionLayout="dropdown"
                        minDate={new Date(2030, 0, 1)}
                        maxDate={new Date(2035, 11, 31)}
                    />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};

export const Footer: Story = {
    parameters: {
        docs: { story: { inline: false, iframeHeight: 540 } },
    },
    render: args => (
        <>
            <StoryExplanation>
                footer shows content under the calendar, like a note on the disabled days. A screen reader reads out its
                changes.
            </StoryExplanation>
            <FormControlWrapper>
                <DatePicker {...args} />
            </FormControlWrapper>
        </>
    ),
    args: {
        defaultValue: new Date(2030, 5, 14),
        disabledDays: { dayOfWeek: [0, 6] },
        footer: 'Weekends are not available.',
        defaultOpen: true,
    },
};

export const Multiple: Story = {
    render: () => (
        <>
            <StoryExplanation>
                With mode=&quot;multiple&quot; every day clicked is added, and clicking a chosen day takes it off. The
                calendar stays open while days are chosen. The trigger lists the chosen dates.
            </StoryExplanation>
            <FormControlWrapper>
                <DatePicker
                    mode="multiple"
                    aria-label="Dates"
                    placeholder="Choose dates"
                    defaultValue={[new Date(2030, 5, 10), new Date(2030, 5, 15), new Date(2030, 5, 20)]}
                    defaultOpen
                />
            </FormControlWrapper>
        </>
    ),
};

export const MultipleWithCount: Story = {
    render: () => (
        <>
            <StoryExplanation>
                showCount shows how many dates are chosen instead of the list. countLabel replaces the dictionary&apos;s
                text, like the second one.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="showCount" formControl>
                    <DatePicker
                        mode="multiple"
                        showCount
                        aria-label="Dates"
                        defaultValue={[new Date(2030, 5, 10), new Date(2030, 5, 15)]}
                    />
                </LabeledExample>
                <LabeledExample label="countLabel" formControl>
                    <DatePicker
                        mode="multiple"
                        showCount
                        countLabel={({ count }) => `${count} ${count === 1 ? 'day' : 'days'}`}
                        aria-label="Dates"
                        defaultValue={[new Date(2030, 5, 10), new Date(2030, 5, 15)]}
                    />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};

export const MultipleWithMinAndMaxDays: Story = {
    render: () => (
        <>
            <StoryExplanation>
                In multiple mode, minDays keeps that many dates chosen: clicking a chosen date doesn&apos;t take it off
                below it. Once maxDays dates are chosen, the other days are disabled until a date is taken off. This one
                takes 2 to 3 dates.
            </StoryExplanation>
            <FormControlWrapper>
                <DatePicker
                    mode="multiple"
                    aria-label="Dates"
                    placeholder="Choose dates"
                    defaultValue={[new Date(2030, 5, 10), new Date(2030, 5, 15), new Date(2030, 5, 20)]}
                    minDays={2}
                    maxDays={3}
                    defaultOpen
                />
            </FormControlWrapper>
        </>
    ),
};

export const Range: Story = {
    render: () => (
        <>
            <StoryExplanation>
                With mode=&quot;range&quot; the first click sets the start and the second the end. The calendar stays
                open after the second click, so the range can still be changed; Escape or a click outside closes it.
            </StoryExplanation>
            <FormControlWrapper>
                <DatePicker
                    mode="range"
                    aria-label="Dates"
                    placeholder="Choose a period"
                    defaultValue={{ from: new Date(2030, 5, 10), to: new Date(2030, 5, 20) }}
                    defaultOpen
                />
            </FormControlWrapper>
        </>
    ),
};

export const ExcludeDisabled: Story = {
    render: () => (
        <>
            <StoryExplanation>
                By default a range can span disabled days, like a period across weekends. With excludeDisabled, a click
                that would span a disabled day starts a new range on the clicked day instead. Here 15 June 2030 is
                disabled: click the 20th to see it.
            </StoryExplanation>
            <FormControlWrapper>
                <DatePicker
                    mode="range"
                    aria-label="Dates"
                    placeholder="Choose a period"
                    defaultValue={{ from: new Date(2030, 5, 10) }}
                    disabledDays={new Date(2030, 5, 15)}
                    excludeDisabled
                    defaultOpen
                />
            </FormControlWrapper>
        </>
    ),
};

export const RangeWithMinAndMaxDays: Story = {
    render: () => (
        <>
            <StoryExplanation>
                In range mode, minDays and maxDays are the shortest and longest range in days, the start and end date
                included. Once the start date is chosen, the days that would make the range too short or too long are
                disabled, and a click on a complete range starts a new one. This one takes 3 to 7 days from 10 June
                2030.
            </StoryExplanation>
            <FormControlWrapper>
                <DatePicker
                    mode="range"
                    aria-label="Dates"
                    placeholder="Choose a period"
                    defaultValue={{ from: new Date(2030, 5, 10) }}
                    minDays={3}
                    maxDays={7}
                    defaultOpen
                />
            </FormControlWrapper>
        </>
    ),
};

export const Clearable: Story = {
    render: () => (
        <>
            <StoryExplanation>
                A chosen date can always be emptied, with the X or by clicking the chosen day again. With
                clearable=&#123;false&#125;, like the second one, there&apos;s no X and the chosen day can&apos;t be
                emptied. A disabled or read-only one, like the third and fourth, hides the X too.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="clearable" formControl>
                    <DatePicker defaultValue={new Date(2030, 5, 15)} />
                </LabeledExample>
                <LabeledExample label="clearable={false}" formControl>
                    <DatePicker defaultValue={new Date(2030, 5, 15)} clearable={false} />
                </LabeledExample>
                <LabeledExample label="disabled" formControl>
                    <DatePicker defaultValue={new Date(2030, 5, 15)} disabled />
                </LabeledExample>
                <LabeledExample label="read-only" formControl>
                    <DatePicker defaultValue={new Date(2030, 5, 15)} readOnly />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};

export const WithTimeInput: Story = {
    render: () => (
        <>
            <StoryExplanation>
                A DatePicker and a TimeInput side by side in a FormFieldRow. Test it with the viewport menu in the
                toolbar (the one that lists Phone, Phablet, Tablet, Laptop and Desktop): Phone and Phablet stack the
                fields, Tablet and up show them side by side.
            </StoryExplanation>
            <FormFieldRow>
                <FormFieldColumn spanTablet={6}>
                    <FormField label="Date" control={<DatePicker placeholder="Choose a date" />} />
                </FormFieldColumn>
                <FormFieldColumn spanTablet={6}>
                    <FormField
                        label="Start time"
                        control={<TimeInput placeholder="Choose a time" min="09:00" max="23:00" step={30} />}
                    />
                </FormFieldColumn>
            </FormFieldRow>
        </>
    ),
};
