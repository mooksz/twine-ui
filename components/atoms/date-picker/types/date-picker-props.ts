import type { ComponentProps } from 'react';
import type { DateRange, DayPickerProps, Matcher } from 'react-day-picker';
import type { OmitStrict } from '@/types/omit-strict';

export type OnErrorChange = (error: string | undefined) => void;

export type DatePickerMessages = {
    // The error for a chosen date that's one of the disabled days, before `minDate` or after `maxDate`.
    unavailableDate?: string;
};

export type DatePickerTriggerProps = OmitStrict<
    Omit<ComponentProps<'button'>, 'value' | 'defaultValue'>,
    'type' | 'onChange' | 'children'
>;

export type DatePickerCalendarProps = Pick<
    DayPickerProps,
    'showWeekNumber' | 'fixedWeeks' | 'showOutsideDays' | 'numberOfMonths' | 'footer'
> & {
    /**
     * Dropdowns for the month, the year or both, instead of text: for a date far away, like a birth date.
     *
     * With a year dropdown, the calendar starts at `minDate`, or 100 years ago without one. It ends at `maxDate`.
     * Without a `maxDate` it ends 10 years after a `minDate` of today or later, and otherwise at the end of this year.
     * So without a `minDate`, dates after this year need a `maxDate`.
     */
    captionLayout?: DayPickerProps['captionLayout'];
};

type DatePickerBaseProps = DatePickerTriggerProps &
    DatePickerCalendarProps & {
        minDate?: Date;
        maxDate?: Date;
        disabledDays?: Matcher | Matcher[];
        required?: boolean;
        placeholder?: string;
        // The calendar popup's name for screen readers, "Calendar" by default. An `aria-label` goes on the trigger.
        calendarLabel?: string;
        defaultOpen?: boolean;
        readOnly?: boolean;
        clearable?: boolean;
        // Replaces the DatePicker's own messages. One that's left out keeps its default.
        messages?: DatePickerMessages;
        /**
         * Called with the message while a chosen date is one of the disabled days, and with undefined when it
         * isn't: on mount, once the date is changed and when the DatePicker unmounts.
         */
        onErrorChange?: OnErrorChange;
    };

export type DatePickerSingleProps = DatePickerBaseProps & {
    mode?: 'single';
    value?: Date | null;
    defaultValue?: Date | null;
    onValueChange?: (value: Date | null) => void;
};

export type DatePickerMultipleProps = DatePickerBaseProps & {
    mode: 'multiple';
    value?: Date[];
    defaultValue?: Date[];
    onValueChange?: (value: Date[]) => void;
    showCount?: boolean;
    countLabel?: (state: { count: number }) => string;
    // The fewest dates that stay chosen: clicking a chosen date doesn't take it off below this.
    minDays?: number;
    // The most dates: once chosen, the other days are disabled until a date is taken off.
    maxDays?: number;
};

export type DatePickerRangeProps = DatePickerBaseProps & {
    mode: 'range';
    value?: DateRange | null;
    defaultValue?: DateRange | null;
    onValueChange?: (value: DateRange | null) => void;
    // A click that would make the range span a disabled day starts a new range on the clicked day instead.
    excludeDisabled?: boolean;
    /**
     * The shortest and longest range in days, the start and end date included. Once the start date is chosen, the
     * days that would make it shorter or longer are disabled, and a click on a complete range starts a new one.
     */
    minDays?: number;
    maxDays?: number;
};
