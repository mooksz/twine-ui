'use client';

import { DatePickerMultiple } from './date-picker-multiple/DatePickerMultiple';
import { DatePickerRange } from './date-picker-range/DatePickerRange';
import { DatePickerSingle } from './date-picker-single/DatePickerSingle';
import type { DatePickerSingleProps, DatePickerMultipleProps, DatePickerRangeProps } from './types/date-picker-props';

type DatePickerProps = DatePickerSingleProps | DatePickerMultipleProps | DatePickerRangeProps;

export function DatePicker(props: Readonly<DatePickerProps>) {
    const { mode } = props;

    if (mode === 'multiple') return <DatePickerMultiple {...props} />;

    if (mode === 'range') return <DatePickerRange {...props} />;

    return <DatePickerSingle {...props} />;
}
