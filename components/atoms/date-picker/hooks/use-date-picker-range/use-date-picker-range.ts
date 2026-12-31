import { type DateRange, type DayPickerProps, defaultDateLib, type Matcher } from 'react-day-picker';
import { useLocale } from '@/hooks/use-locale/use-locale';
import { longDateFormatter } from '@/utils/long-date-formatter';
import { toIsoDate } from '@/utils/to-iso-date';
import { useDatePicker } from '../use-date-picker/use-date-picker';
import type { DatePickerRangeProps } from '../../types/date-picker-props';
import type { DatePickerFieldProps } from '../../date-picker-field/DatePickerField';

/**
 * Range mode: a start and an end date, null when empty. The calendar stays open after the second click, so the
 * range can still change. Submits ${name}-from and ${name}-to; the validation input holds the range for required, and
 * Base UI's Form gets it as { from, to }.
 */
export function useDatePickerRange(props: Readonly<DatePickerRangeProps>): DatePickerFieldProps {
    const {
        mode,
        value,
        defaultValue = null,
        onValueChange,
        minDate,
        maxDate,
        disabledDays,
        name,
        required,
        placeholder,
        calendarLabel,
        disabled,
        readOnly,
        messages,
        onErrorChange,
        defaultOpen,
        clearable = true,
        excludeDisabled,
        minDays,
        maxDays,
        showWeekNumber,
        fixedWeeks,
        showOutsideDays,
        numberOfMonths,
        captionLayout,
        footer,
        ...triggerProps
    } = props;
    const emptyValue = null;
    const hasValue = (range: DateRange | null) => range?.from !== undefined;
    const selectedValueToDates = (range: DateRange | null) =>
        [range?.from, range?.to].filter(date => date !== undefined);

    const {
        selected,
        select,
        open,
        setOpen,
        triggerRef,
        showClearButton,
        clear,
        startMonth,
        endMonth,
        unavailableDays,
    } = useDatePicker<DateRange | null>({
        value,
        defaultValue,
        emptyValue,
        hasValue,
        selectedValueToDates,
        onValueChange,
        minDate,
        maxDate,
        disabledDays,
        defaultOpen,
        clearable,
        disabled,
        readOnly,
        messages,
        onErrorChange,
    });
    const locale = useLocale();

    function onSelectRange(range: DateRange | undefined) {
        select(range ?? emptyValue);
    }

    // The trigger text: "10–20 June 2030", or the start date alone until the end is chosen.
    function formatValue(range: DateRange | null) {
        if (!range?.from) return undefined;

        if (!range.to) return longDateFormatter(locale).format(range.from);

        return longDateFormatter(locale).formatRange(range.from, range.to);
    }

    // A minimum of 1 day is no minimum.
    const hasMinDays = minDays !== undefined && minDays > 1;

    // The days that make the range shorter than minDays or longer than maxDays, once only the start date is chosen.
    function getDisabledDaysForRangeLength(range: DateRange | null): Matcher[] {
        const { from, to } = range ?? {};

        if (!from || to) return [];

        const { addDays } = defaultDateLib;
        const getDistanceToEnd = (rangeLength: number) => rangeLength - 1;
        /**
         * { after, before } matches the days between the two dates, without the dates themselves.
         * A click before the start date makes it the end date, so each limit has a matcher on both sides of it.
         */
        const tooShortDays = hasMinDays
            ? [
                  // Before the start date: the days that make the range shorter than minDays.
                  { after: addDays(from, -getDistanceToEnd(minDays)), before: from },
                  // After the start date: the days that make the range shorter than minDays.
                  { after: from, before: addDays(from, getDistanceToEnd(minDays)) },
              ]
            : [];
        const tooLongDays =
            maxDays !== undefined
                ? [
                      // Before the start date: the days that make the range longer than maxDays.
                      { before: addDays(from, -getDistanceToEnd(maxDays)) },
                      // After the start date: the days that make the range longer than maxDays.
                      { after: addDays(from, getDistanceToEnd(maxDays)) },
                  ]
                : [];

        return [...tooShortDays, ...tooLongDays];
    }

    /**
     * Our "nothing chosen" is null, because undefined means "the DatePicker is uncontrolled" (see use-date-picker for
     * why we chose that). DayPicker uses undefined for "nothing chosen", so null is converted here.
     */
    const computedValue = selected ?? undefined;

    /**
     * DayPicker's required isn't form-required: it means clearable or not.
     * Our required (the form can't be submitted empty) is checked by the validation input.
     * Keeping the two apart means a required DatePicker can still be reset,
     * yet the form cannot submit until a date is chosen again.
     * DayPicker's types only accept a literal true for required, hence the spread instead of required={!clearable}.
     */
    const sharedDayPickerProps = {
        mode,
        selected: computedValue,
        onSelect: onSelectRange,
        excludeDisabled,
        /**
         * The days that break minDays or maxDays are only disabled while just the start date is chosen. Without
         * resetOnSelect, a click on a complete range moves its start or end date to any day, so the range could get
         * longer than maxDays. With it, the click starts a new range, and the next click only reaches enabled days.
         */
        resetOnSelect: hasMinDays || maxDays !== undefined,
        /**
         * DayPicker's min is the number of nights in the range, minDays the number of days, start and end date
         * included: 1 to 3 June is 3 days, but 2 nights.
         */
        min: hasMinDays ? minDays - 1 : undefined,
    };
    const dayPickerProps: DayPickerProps = clearable
        ? sharedDayPickerProps
        : { ...sharedDayPickerProps, required: true };

    // Always both inputs, "" for a date not chosen yet, so FormData always gets both names.
    const valueInputs = name
        ? [
              { name: `${name}-from`, value: selected?.from ? toIsoDate(selected.from) : '' },
              { name: `${name}-to`, value: selected?.to ? toIsoDate(selected.to) : '' },
          ]
        : [];
    // The range as an ISO 8601 interval ("2030-06-10/2030-06-20"), the start date alone, or "" without a range.
    const validationInputValue = selectedValueToDates(selected)
        .map(date => toIsoDate(date))
        .join('/');
    // The native required is already happy with only a start date, so this asks for two dates with a slash between them.
    const validationInputPattern = required ? '.+/.+' : undefined;
    const formattedValue = formatValue(selected);
    const defaultMonth = selected?.from;

    return {
        validationInputName: name,
        validationInputValue,
        validationInputRequired: required,
        validationInputPattern,
        valueInputs,
        formattedValue,
        defaultMonth,
        placeholder,
        calendarLabel,
        disabled,
        readOnly,
        open,
        onOpenChange: setOpen,
        triggerRef,
        showClearButton,
        onClear: clear,
        startMonth,
        endMonth,
        disabledDays: [...unavailableDays, ...getDisabledDaysForRangeLength(selected)],
        dayPickerProps,
        calendarProps: { showWeekNumber, fixedWeeks, showOutsideDays, numberOfMonths, captionLayout, footer },
        triggerProps,
    };
}
