'use client';

import { Field } from '@base-ui/react/field';
import { Popover } from '@base-ui/react/popover';
import { type ChangeEventHandler, type ComponentProps, type Ref, type RefObject, useId } from 'react';
import {
    type ClassNames,
    DayPicker,
    type Matcher,
    type PropsMulti,
    type PropsMultiRequired,
    type PropsRange,
    type PropsRangeRequired,
    type PropsSingle,
    type PropsSingleRequired,
} from 'react-day-picker';
import { clsx } from 'clsx';
import { Calendar } from 'lucide-react';
import { useLocale } from '@/hooks/use-locale/use-locale';
import { useMergeRefs } from '@/hooks/use-merge-refs/use-merge-refs';
import { useStopOwnPress } from '@/hooks/use-stop-own-press/use-stop-own-press';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import { Chevron } from '../../chevron/Chevron';
import { ClearButton } from '../../clear-button/ClearButton';
import { DAY_PICKER_LOCALES } from '../consts/day-picker-locales';
import { YEARS_AHEAD } from '../consts/years-ahead';
import { CalendarDropdown } from './calendar-dropdown/CalendarDropdown';
import css from './DatePickerField.module.scss';
import type { DatePickerCalendarProps, DatePickerTriggerProps } from '../types/date-picker-props';
import type { ValueInput } from '../types/value-input';

// DayPicker's own CSS isn't loaded: every part it renders gets one of our classes instead.
const CALENDAR_CLASS_NAMES: Partial<ClassNames> = {
    root: css.calendar,
    month: css.month,
    month_caption: css['month-caption'],
    caption_label: css['caption-label'],
    dropdowns: css.dropdowns,
    dropdown_root: css['dropdown-root'],
    dropdown: css.dropdown,
    button_previous: css['month-button'],
    button_next: css['month-button'],
    chevron: css.chevron,
    month_grid: css['month-grid'],
    weekday: css.weekday,
    day: css.day,
    day_button: css['day-button'],
    selected: css.selected,
    range_start: css['range-start'],
    range_middle: css['range-middle'],
    range_end: css['range-end'],
    today: css.today,
    hidden: css.hidden,
    week_number: css['week-number'],
    week_number_header: css['week-number-header'],
    outside: css.outside,
    months: css.months,
    footer: css.footer,
};

// The month arrows and dropdowns use our Chevron Atom instead of DayPicker's own icon, and our own <select>.
const CALENDAR_COMPONENTS = { Chevron, Select: CalendarDropdown };

export type DatePickerFieldProps = {
    // The name Base UI's Field registers for the validation input: Form's errors[name] and onFormSubmit's values.
    validationInputName?: string;
    // Whether the validation input's name and value also go into the native form data; only single sets it.
    validationInputInFormData?: boolean;
    validationInputValue?: string;
    validationInputRequired?: boolean;
    // What the validation input's value has to look like, for a check required can't do. Only range sets it.
    validationInputPattern?: string;
    // Hidden inputs for what multiple and range submit: one per date, or a -from and a -to.
    valueInputs?: ValueInput[];
    // The chosen value as text for the trigger, or undefined to show the placeholder.
    formattedValue?: string;
    // The month the calendar opens on: the (first) chosen date's, or today's when undefined.
    defaultMonth?: Date;
    placeholder?: string;
    calendarLabel?: string;
    disabled?: boolean;
    readOnly?: boolean;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    triggerRef: RefObject<HTMLButtonElement | null>;
    showClearButton: boolean;
    onClear: () => void;
    // minDate and maxDate: the month arrows stop at these months, and the days outside them are disabled.
    startMonth?: Date;
    endMonth?: Date;
    disabledDays: Matcher[];
    /**
     * The choice in DayPicker's own shape, which the mode hooks convert ours into: selected instead of value,
     * undefined instead of null for "nothing chosen", onSelect instead of onValueChange, and required meaning
     * clearable={false}. So these are DayPicker's types, not ours. One per mode, plus a "Required" variant for
     * clearable={false}. (DayPicker's DayPickerProps would also allow one without a mode, which has no onSelect.)
     */
    dayPickerProps:
        PropsSingle | PropsSingleRequired | PropsMulti | PropsMultiRequired | PropsRange | PropsRangeRequired;
    calendarProps?: DatePickerCalendarProps;
    // Whatever else the DatePicker gets (aria-label, id, className, handlers): it all goes on the trigger.
    triggerProps: DatePickerTriggerProps;
};

/**
 * What Field.Control passes its render function. Base UI types it as generic HTML props without name, value and
 * required, but they are there at runtime, hence the cast below.
 */
type FieldControlProps = Omit<ComponentProps<'button'>, 'ref'> & {
    ref: Ref<HTMLInputElement>;
    onChange: ChangeEventHandler<HTMLInputElement>;
    required: boolean;
};

/**
 * The markup every mode shares: the trigger button, the X, the form inputs and the calendar in a popover.
 * The mode hooks (use-date-picker-single/-multiple/-range) work out every prop; this component only renders.
 */
export function DatePickerField(props: Readonly<DatePickerFieldProps>) {
    const { t } = useDictionary();
    const {
        validationInputName,
        validationInputInFormData,
        validationInputValue = '',
        validationInputRequired,
        validationInputPattern,
        valueInputs = [],
        formattedValue,
        defaultMonth,
        placeholder = t('datePicker.placeholder'),
        calendarLabel = t('datePicker.calendar'),
        disabled,
        readOnly,
        open,
        onOpenChange,
        triggerRef,
        showClearButton,
        onClear,
        startMonth,
        endMonth,
        disabledDays,
        dayPickerProps,
        calendarProps,
        triggerProps,
    } = props;
    const {
        ref,
        className,
        id,
        onFocus,
        onBlur,
        'aria-label': triggerLabel,
        'aria-labelledby': triggerLabelledBy,
        'aria-describedby': triggerDescribedBy,
        ...restTriggerProps
    } = triggerProps;
    // Typed for the input Field.Control renders by default, but they end up on the trigger.
    const triggerFieldProps = { id, onFocus, onBlur, 'aria-describedby': triggerDescribedBy } as Field.Control.Props;
    const mergedTriggerRef = useMergeRefs(triggerRef, ref);
    const valueId = useId();
    const readOnlyId = useId();
    const locale = useLocale();
    /**
     * The disabled trigger has pointer-events: none, so its text can still be selected and copied. But a click then goes
     * through it to the element around it, and a clickable parent, like a card, would react. This stops that click.
     */
    const controlRef = useStopOwnPress<HTMLDivElement>();

    /**
     * In a FormField, Field.Control links the trigger to FormField's label (say "Eventdate") through aria-labelledby.
     * Aria-labelledby replaces the text as the name: a screen reader would read only "Eventdate".
     * Adding the id of the span with the formattedValue makes it read "Eventdate, 15 June 2030".
     * Without a selected date that span shows the placeholder, which is left out: the name stays "Eventdate".
     */
    function labelledByWithText(labelledBy: string | undefined) {
        if (!labelledBy || !formattedValue) return labelledBy;

        return `${labelledBy} ${valueId}`;
    }

    // An aria-label replaces the text as the name too, so the formattedValue is added to it.
    const triggerLabelWithText = triggerLabel && formattedValue ? `${triggerLabel}, ${formattedValue}` : triggerLabel;

    // A button can't be aria-readonly, so a read-only trigger is described as read-only instead.
    function describedByWithReadOnly(describedBy: string | undefined) {
        if (!readOnly) return describedBy;

        return describedBy ? `${describedBy} ${readOnlyId}` : readOnlyId;
    }

    /**
     * The month the calendar ends at. With a year dropdown and no maxDate, it ends in December, 10 years from
     * now or 10 years after minDate, whichever is later.
     */
    function getEndMonth() {
        const hasYearDropdown =
            calendarProps?.captionLayout === 'dropdown' || calendarProps?.captionLayout === 'dropdown-years';

        if (endMonth || !hasYearDropdown) return endMonth;

        const currentYear = new Date().getFullYear();
        const startYear = startMonth?.getFullYear() ?? currentYear;
        const endYear = Math.max(currentYear, startYear) + YEARS_AHEAD;
        const december = 11;

        return new Date(endYear, december);
    }

    // A failed submit focuses the first invalid input: here the hidden one, so focus moves on to the trigger.
    function onFocusInput() {
        triggerRef.current?.focus();
    }

    return (
        <Popover.Root open={open} onOpenChange={onOpenChange}>
            <div ref={controlRef} className={css.control}>
                {/* Field.Control has to render an input, the only element with native validation. The render
                    function splits its props: the input ones go on a hidden input, the rest (id, aria links,
                    focus handlers, disabled) on the trigger, so FormField's label and errors point at the button. */}
                <Field.Control
                    name={validationInputName}
                    value={validationInputValue}
                    required={validationInputRequired}
                    disabled={disabled}
                    {...triggerFieldProps}
                    render={fieldProps => {
                        const {
                            ref,
                            name,
                            value,
                            onChange,
                            required,
                            'aria-labelledby': fieldLabelledBy,
                            'aria-describedby': fieldDescribedBy,
                            ...restFieldProps
                        } = fieldProps as FieldControlProps;
                        // The DatePicker's own disabled or its FormField's.
                        const fieldDisabled = restFieldProps.disabled;
                        const hasClearButton = showClearButton && !fieldDisabled;

                        return (
                            <>
                                <Popover.Trigger
                                    {...restFieldProps}
                                    ref={mergedTriggerRef}
                                    data-readonly={readOnly || undefined}
                                    aria-label={triggerLabelWithText}
                                    // An aria-labelledby of the DatePicker's own wins over FormField's label.
                                    aria-labelledby={labelledByWithText(triggerLabelledBy ?? fieldLabelledBy)}
                                    aria-describedby={describedByWithReadOnly(fieldDescribedBy)}
                                    className={clsx(css.trigger, hasClearButton && css['has-clear-button'], className)}
                                    {...restTriggerProps}
                                >
                                    <Calendar className={css.icon} aria-hidden="true" />
                                    <span id={valueId} className={clsx(css.value, !formattedValue && css.placeholder)}>
                                        {formattedValue ?? placeholder}
                                    </span>
                                    {readOnly && (
                                        <span id={readOnlyId} className="sr-only">
                                            {t('datePicker.readOnly')}
                                        </span>
                                    )}
                                </Popover.Trigger>

                                {/* Base UI's Form builds onFormSubmit from the name Field.Control holds in React, not from this <input>;
                                the browser's form data only has what's on this <input>. Multiple and range leave it nameless, so
                                their value inputs alone are in the form data. Single has no value inputs: its name goes on this
                                <input>, which covers both the form data and onFormSubmit. */}
                                <input
                                    ref={ref}
                                    name={validationInputInFormData ? name : undefined}
                                    value={value}
                                    onChange={onChange}
                                    required={required}
                                    pattern={validationInputPattern}
                                    /*
                                     * A disabled input is left out of validation, so a disabled field never blocks a
                                     * submit.
                                     */
                                    disabled={fieldDisabled}
                                    // Like a native read-only input, a read-only DatePicker is left out of validation.
                                    readOnly={readOnly}
                                    onFocus={onFocusInput}
                                    /*
                                     * Invisible, out of the tab order and hidden from screen readers: the trigger is
                                     * what people use.
                                     */
                                    className="sr-only"
                                    tabIndex={-1}
                                    aria-hidden="true"
                                />

                                {hasClearButton && <ClearButton onClick={onClear} className={css['clear-button']} />}

                                {/* Disabled with the field, so a disabled DatePicker submits nothing, like a
                                    native input. */}
                                {valueInputs.map(valueInput => (
                                    <input
                                        key={`${valueInput.name}-${valueInput.value}`}
                                        type="hidden"
                                        name={valueInput.name}
                                        value={valueInput.value}
                                        disabled={fieldDisabled}
                                    />
                                ))}

                                <Popover.Portal>
                                    <Popover.Positioner
                                        side="bottom"
                                        align="start"
                                        sideOffset={6}
                                        className={css.positioner}
                                    >
                                        {/* initialFocus={false}: the popup doesn't move focus itself; DayPicker's autoFocus
                                            puts it on the chosen day or today. */}
                                        <Popover.Popup
                                            aria-label={calendarLabel}
                                            className={css.popup}
                                            initialFocus={false}
                                        >
                                            <DayPicker
                                                {...dayPickerProps}
                                                {...calendarProps}
                                                startMonth={startMonth}
                                                endMonth={getEndMonth()}
                                                // A calendar that's open when its FormField becomes disabled stays open, with every day disabled.
                                                disabled={fieldDisabled || disabledDays}
                                                defaultMonth={defaultMonth}
                                                locale={DAY_PICKER_LOCALES[locale]}
                                                // Weeks start on Monday.
                                                weekStartsOn={1}
                                                // The month arrows on either side of the month name.
                                                navLayout="around"
                                                classNames={CALENDAR_CLASS_NAMES}
                                                components={CALENDAR_COMPONENTS}
                                                // The calendar mounts once the user opens it; focus goes to the chosen day or today.
                                                // eslint-disable-next-line jsx-a11y/no-autofocus
                                                autoFocus
                                            />
                                        </Popover.Popup>
                                    </Popover.Positioner>
                                </Popover.Portal>
                            </>
                        );
                    }}
                />
            </div>
        </Popover.Root>
    );
}
