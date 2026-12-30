import { DatePickerField } from '../date-picker-field/DatePickerField';
import { useDatePickerRange } from '../hooks/use-date-picker-range/use-date-picker-range';
import type { DatePickerRangeProps } from '../types/date-picker-props';

/**
 * Picks a start and an end date.
 * - Value: `{ from, to }`, or `null` once emptied (the X or clicking a one-day range again).
 * - Calendar: stays open after the second click, so the range can still change.
 * - Trigger: "10–20 June 2030", or the start date alone until the end is chosen.
 * - Value inputs: `${name}-from` and `${name}-to`, `""` for a date not chosen yet.
 *   Without a name, they aren't rendered.
 * - Validation input: the range as `2030-06-10/2030-06-20`, the start date alone until the end is chosen, or `""`
 *   without a range. It isn't in the form data, but gives Base UI's Form the name (its `errors[name]`) and
 *   `onFormSubmit` its value.
 * - Required: native `required` on the validation input, plus a `pattern` that asks for both dates.
 * - `clearable={false}`: no X, and the range can't be emptied.
 */
export function DatePickerRange(props: Readonly<DatePickerRangeProps>) {
    const datePickerFieldProps = useDatePickerRange(props);

    return <DatePickerField {...datePickerFieldProps} />;
}
