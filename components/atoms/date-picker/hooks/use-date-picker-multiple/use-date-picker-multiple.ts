import { dateMatchModifiers, type DayPickerProps, type Matcher } from 'react-day-picker';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import { useLocale } from '@/hooks/use-locale/use-locale';
import { longDateFormatter } from '@/utils/long-date-formatter';
import { toIsoDate } from '@/utils/to-iso-date';
import { useDatePicker } from '../use-date-picker/use-date-picker';
import type { DatePickerMultipleProps } from '../../types/date-picker-props';
import type { DatePickerFieldProps } from '../../date-picker-field/DatePickerField';

/**
 * Multiple mode: any number of dates, [] when empty. The calendar stays open while picking.
 * Submits one value input per date; the validation input holds them all for required, and Base UI's Form gets
 * them as an array.
 */
export function useDatePickerMultiple(props: Readonly<DatePickerMultipleProps>): DatePickerFieldProps {
    const { t } = useDictionary();
    const {
        mode,
        value,
        defaultValue = [],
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
        showCount,
        countLabel = ({ count }) =>
            count === 1 ? t('datePicker.countLabel.singular', { count }) : t('datePicker.countLabel.plural', { count }),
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
    const emptyValue: Date[] = [];
    const hasValue = (dates: Date[]) => dates.length > 0;
    const selectedValueToDates = (dates: Date[]) => dates;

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
    } = useDatePicker<Date[]>({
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

    function onSelectDays(dates: Date[] | undefined) {
        select(dates ?? emptyValue);
    }

    /**
     * The trigger text: "3 dates" with showCount, otherwise every date in a list
     * ("10 June 2030, 11 June 2030 and 20 June 2030").
     */
    function formatValue(dates: Date[]) {
        if (dates.length === 0) return undefined;

        if (showCount) return countLabel({ count: dates.length });

        const formattedDates = dates.map(date => longDateFormatter(locale).format(date));

        return new Intl.ListFormat(locale, { type: 'conjunction' }).format(formattedDates);
    }

    /**
     * One input per date under the same name. When empty, one "" input keeps the name in
     * the submitted form, as an empty single DatePicker does.
     */
    function createValueInputs(dates: Date[]) {
        if (!name) return [];

        if (dates.length === 0) return [{ name, value: '' }];

        return dates.map(date => ({ name, value: toIsoDate(date) }));
    }

    /**
     * DayPicker's required isn't form-required: it means clearable or not.
     * Our required (the form can't be submitted empty) is checked by the validation input.
     * Keeping the two apart means a required DatePicker can still be reset,
     * yet the form cannot submit until a date is chosen again.
     * DayPicker's types only accept a literal true for required, hence two objects instead of required={!clearable}.
     */
    const dayPickerProps: DayPickerProps = clearable
        ? { mode, selected, onSelect: onSelectDays, min: minDays }
        : { mode, required: true, selected, onSelect: onSelectDays, min: minDays };

    const isMaxDaysReached = maxDays !== undefined && selected.length >= maxDays;
    const unchosenDays: Matcher[] = isMaxDaysReached ? [(date: Date) => !dateMatchModifiers(date, selected)] : [];

    // The dates separated by commas, or "" without any.
    const validationInputValue = selected.map(date => toIsoDate(date)).join(',');
    const valueInputs = createValueInputs(selected);
    const formattedValue = formatValue(selected);
    const defaultMonth = selected[0];

    return {
        validationInputName: name,
        validationInputValue,
        validationInputRequired: required,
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
        disabledDays: [...unavailableDays, ...unchosenDays],
        dayPickerProps,
        calendarProps: { showWeekNumber, fixedWeeks, showOutsideDays, numberOfMonths, captionLayout, footer },
        triggerProps,
    };
}
