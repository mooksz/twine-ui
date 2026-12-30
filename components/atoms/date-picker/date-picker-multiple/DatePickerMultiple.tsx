import { DatePickerField } from '../date-picker-field/DatePickerField';
import { useDatePickerMultiple } from '../hooks/use-date-picker-multiple/use-date-picker-multiple';
import type { DatePickerMultipleProps } from '../types/date-picker-props';

/**
 * Picks any number of dates.
 * - Value: a `Date[]`, or `[]` once emptied (the X or clicking off the last day).
 * - Calendar: stays open; clicking a chosen day takes it off.
 * - Trigger: the dates as a list, or a count with `showCount` ("3 dates"; `countLabel` overrides the text).
 * - Value inputs: one per date (`${name}=2030-06-10`, `${name}=2030-06-20`), one `${name}=""` when empty.
 *   Without a name, they aren't rendered.
 * - Validation input: the dates as `2030-06-10,2030-06-20`, or `""` without any. It isn't in the form data, but
 *   gives Base UI's Form the name (its `errors[name]`) and `onFormSubmit` its value.
 * - Required: native `required` on the validation input, so at least one date has to be chosen.
 * - `clearable={false}`: no X, and the last date can't be taken off.
 */
export function DatePickerMultiple(props: Readonly<DatePickerMultipleProps>) {
    const datePickerFieldProps = useDatePickerMultiple(props);

    return <DatePickerField {...datePickerFieldProps} />;
}
