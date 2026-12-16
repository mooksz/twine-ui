import { DatePickerField } from '../date-picker-field/DatePickerField';
import { useDatePickerSingle } from '../hooks/use-date-picker-single/use-date-picker-single';
import type { DatePickerSingleProps } from '../types/date-picker-props';

/**
 * Picks one date.
 * - Value: a `Date`, or `null` once emptied (the X or clicking the chosen day).
 * - Calendar: closes after a pick.
 * - Form: the validation input carries the name and the date (`${name}=2030-06-15`), or `""` when empty.
 *   It has no value inputs; without a name, nothing is submitted.
 * - Required: native `required` on that same input.
 * - `clearable={false}`: no X, and the chosen day can't be emptied.
 */
export function DatePickerSingle(props: Readonly<DatePickerSingleProps>) {
    const datePickerFieldProps = useDatePickerSingle(props);

    return <DatePickerField {...datePickerFieldProps} />;
}
