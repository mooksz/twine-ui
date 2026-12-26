import { useFieldRootContext } from '@base-ui/react/internals/field-root-context';
import { use, useEffect, useEffectEvent, useId, useRef, useState } from 'react';
import { dateMatchModifiers, type Matcher } from 'react-day-picker';
import { dictionary } from '@/dictionary/dictionary';
import { ControlErrorContext } from '../../../form-field/form-field-root/control-error-context';
import type { DatePickerErrorMessages, OnErrorChange } from '../../types/date-picker-props';

type UseDatePickerOptions<Value> = {
    value?: Value;
    defaultValue: Value;
    // What the X sets
    emptyValue: Value;
    hasValue: (value: Value) => boolean;
    // The chosen dates in the mode's value (Date | null, Date[] or DateRange | null)
    selectedValueToDates: (value: Value) => Date[];
    onValueChange?: (value: Value) => void;
    minDate?: Date;
    maxDate?: Date;
    disabledDays?: Matcher | Matcher[];
    defaultOpen?: boolean;
    clearable: boolean;
    disabled?: boolean;
    readOnly?: boolean;
    errorMessages?: DatePickerErrorMessages;
    onErrorChange?: OnErrorChange;
};

/**
 * The state every mode shares: open or closed, the value (controlled or not), the X and the minDate/maxDate limits.
 * The mode hooks build on it; Value is Date | null, Date[] or DateRange | null.
 */
export function useDatePicker<Value>(options: UseDatePickerOptions<Value>) {
    const {
        value,
        defaultValue,
        emptyValue,
        hasValue,
        selectedValueToDates,
        onValueChange,
        minDate,
        maxDate,
        disabledDays = [],
        defaultOpen = false,
        clearable,
        disabled,
        readOnly,
        errorMessages,
        onErrorChange,
    } = options;
    const controlId = useId();
    const triggerRef = useRef<HTMLButtonElement>(null);
    const [openState, setOpenState] = useState(defaultOpen);
    const { disabled: fieldDisabled } = useFieldRootContext();
    const { setControlError } = use(ControlErrorContext);
    const isEditable = !disabled && !fieldDisabled && !readOnly;
    const open = openState && isEditable;

    // Without this, a DatePicker that closed because it was disabled would open again once it's enabled.
    if (openState && !isEditable) setOpenState(false);

    // Used while value is undefined, so a DatePicker works uncontrolled.
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
    /**
     * Value decides who controls the value. undefined: the DatePicker is uncontrolled. null: the parent controls it
     * and nothing is chosen. We chose this over DayPicker's rule (controlled once onSelect is passed) because:
     * - every other field works this way: React's inputs, Base UI's components, our Select and TimeInput;
     * - adding onValueChange never changes behaviour. Under DayPicker's rule, a parent that only listens
     *   (<DatePicker defaultValue={today} onValueChange={track} />) would silently freeze the DatePicker on today.
     * The cost: "nothing chosen" is null instead of undefined, converted for DayPicker in one line per mode.
     * value ?? uncontrolledValue would treat null like undefined and show the old own value again (hence NOSONAR).
     */
    const selected = value === undefined ? uncontrolledValue : value; // NOSONAR
    // minDate and maxDate themselves stay pickable; only the days before and after them are disabled.
    const unavailableDays: Matcher[] = [
        ...(minDate ? [{ before: minDate }] : []),
        ...(maxDate ? [{ after: maxDate }] : []),
        ...[disabledDays].flat(),
    ];
    const hasSelectedUnavailableDate = selectedValueToDates(selected).some(date =>
        dateMatchModifiers(date, unavailableDays),
    );
    const unavailableDateMessage = errorMessages?.unavailableDate ?? dictionary('datePicker.unavailableDate');
    const error = hasSelectedUnavailableDate ? unavailableDateMessage : undefined;
    const reportError = useEffectEvent((reportedError: string | undefined) => {
        setControlError?.({ id: controlId, error: reportedError });
        onErrorChange?.(reportedError);
    });

    useEffect(() => {
        reportError(error);
    }, [error]);

    useEffect(() => () => reportError(undefined), []);
    // No X on a disabled or read-only DatePicker: it couldn't be used anyway.
    const showClearButton = clearable && hasValue(selected) && isEditable;

    function setOpen(nextOpen: boolean) {
        if (readOnly && nextOpen) return;

        setOpenState(nextOpen);
    }

    /**
     * Always updates the own value too:
     * a controlled DatePicker ignores it and shows value, an uncontrolled one shows it.
     */
    function select(nextValue: Value) {
        setUncontrolledValue(nextValue);
        onValueChange?.(nextValue);
    }

    // The X disappears once the value is empty, so focus goes back to the trigger instead of getting lost.
    function clear() {
        select(emptyValue);
        triggerRef.current?.focus();
    }

    return {
        selected,
        select,
        open,
        setOpen,
        triggerRef,
        showClearButton,
        clear,
        startMonth: minDate,
        endMonth: maxDate,
        unavailableDays,
    };
}
