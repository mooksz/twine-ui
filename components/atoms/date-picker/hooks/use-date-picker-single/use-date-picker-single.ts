import type { DayPickerProps } from 'react-day-picker';
import { useLocale } from '@/hooks/use-locale/use-locale';
import { longDateFormatter } from '@/utils/long-date-formatter';
import { toIsoDate } from '@/utils/to-iso-date';
import { useDatePicker } from '../use-date-picker/use-date-picker';
import type { DatePickerSingleProps } from '../../types/date-picker-props';
import type { DatePickerFieldProps } from '../../date-picker-field/DatePickerField';

/** Single mode: one Date, or null when empty. Its validation input carries the name and the date. */
export function useDatePickerSingle(props: Readonly<DatePickerSingleProps>): DatePickerFieldProps {
    const {
        // Single is the default mode, so it may be left out.
        mode = 'single',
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
        showWeekNumber,
        fixedWeeks,
        showOutsideDays,
        numberOfMonths,
        captionLayout,
        footer,
        ...triggerProps
    } = props;
    const emptyValue = null;
    const hasValue = (date: Date | null) => date !== null;
    const selectedValueToDates = (date: Date | null) => (date ? [date] : []);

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
    } = useDatePicker<Date | null>({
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

    // Picking a day closes the calendar; taking the chosen day off (day is undefined) keeps it open for a new pick.
    function onSelectDay(day: Date | undefined) {
        select(day ?? emptyValue);

        if (day) setOpen(false);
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
     * DayPicker's types only accept a literal true for required, hence two objects instead of required={!clearable}.
     */
    const dayPickerProps: DayPickerProps = clearable
        ? { mode, selected: computedValue, onSelect: onSelectDay }
        : { mode, required: true, selected: computedValue, onSelect: onSelectDay };

    const defaultMonth = computedValue;
    const validationInputValue = computedValue ? toIsoDate(computedValue) : '';
    const formattedValue = computedValue ? longDateFormatter(locale).format(computedValue) : undefined;

    return {
        validationInputName: name,
        validationInputInFormData: true,
        validationInputValue,
        validationInputRequired: required,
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
        disabledDays: unavailableDays,
        dayPickerProps,
        calendarProps: { showWeekNumber, fixedWeeks, showOutsideDays, numberOfMonths, captionLayout, footer },
        triggerProps,
    };
}
