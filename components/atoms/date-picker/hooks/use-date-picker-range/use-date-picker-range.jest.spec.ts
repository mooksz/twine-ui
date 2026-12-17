// Generated from use-date-picker-range.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { dateMatchModifiers } from 'react-day-picker';
import { dictionary } from '@/dictionary/dictionary';
import { useDatePickerRange } from './use-date-picker-range';

const JUNE_10_2030 = new Date(2030, 5, 10);
const JUNE_15_2030 = new Date(2030, 5, 15);
const JUNE_20_2030 = new Date(2030, 5, 20);
const JULY_2_2030 = new Date(2030, 6, 2);

type Options = Parameters<typeof useDatePickerRange>[0];

const OPTIONS: Options = { mode: 'range', defaultOpen: false, clearable: true };

describe('useDatePickerRange', () => {
    it('formats the range as its formatted value', () => {
        const { result } = renderHook(() =>
            useDatePickerRange({ ...OPTIONS, defaultValue: { from: JUNE_10_2030, to: JUNE_20_2030 } }),
        );

        expect(result.current.formattedValue).toBe('June 10\u2009–\u200920, 2030');
    });

    it('formats a range across months as its formatted value', () => {
        const { result } = renderHook(() =>
            useDatePickerRange({ ...OPTIONS, defaultValue: { from: JUNE_15_2030, to: JULY_2_2030 } }),
        );

        expect(result.current.formattedValue).toBe('June 15\u2009–\u2009July 2, 2030');
    });

    it('formats the start date alone as its formatted value without an end date', () => {
        const { result } = renderHook(() => useDatePickerRange({ ...OPTIONS, defaultValue: { from: JUNE_10_2030 } }));

        expect(result.current.formattedValue).toBe('June 10, 2030');
    });

    it('has no formatted value without a range', () => {
        const { result } = renderHook(() => useDatePickerRange(OPTIONS));

        expect(result.current.formattedValue).toBeUndefined();
    });

    it('gives the start and end under its name with -from and -to', () => {
        const { result } = renderHook(() =>
            useDatePickerRange({ ...OPTIONS, name: 'date', defaultValue: { from: JUNE_10_2030, to: JUNE_20_2030 } }),
        );

        expect(result.current.valueInputs).toEqual([
            { name: 'date-from', value: '2030-06-10' },
            { name: 'date-to', value: '2030-06-20' },
        ]);
    });

    it('gives an empty end with only a start date', () => {
        const { result } = renderHook(() =>
            useDatePickerRange({ ...OPTIONS, name: 'date', defaultValue: { from: JUNE_10_2030 } }),
        );

        expect(result.current.valueInputs).toEqual([
            { name: 'date-from', value: '2030-06-10' },
            { name: 'date-to', value: '' },
        ]);
    });

    it('gives an empty start and end without a range', () => {
        const { result } = renderHook(() => useDatePickerRange({ ...OPTIONS, name: 'date' }));

        expect(result.current.valueInputs).toEqual([
            { name: 'date-from', value: '' },
            { name: 'date-to', value: '' },
        ]);
    });

    it('gives no value inputs without a name', () => {
        const { result } = renderHook(() =>
            useDatePickerRange({ ...OPTIONS, defaultValue: { from: JUNE_10_2030, to: JUNE_20_2030 } }),
        );

        expect(result.current.valueInputs).toEqual([]);
    });

    it('gives the start and end date as YYYY-MM-DD, separated by a slash, under its name', () => {
        const { result } = renderHook(() =>
            useDatePickerRange({ ...OPTIONS, name: 'date', defaultValue: { from: JUNE_10_2030, to: JUNE_20_2030 } }),
        );

        expect(result.current).toMatchObject({
            validationInputName: 'date',
            validationInputValue: '2030-06-10/2030-06-20',
        });
    });

    it("gives the start and end date as YYYY-MM-DD for Form's onFormSubmit", () => {
        const { result } = renderHook(() =>
            useDatePickerRange({ ...OPTIONS, defaultValue: { from: JUNE_10_2030, to: JUNE_20_2030 } }),
        );

        expect(result.current.formValue).toEqual({ from: '2030-06-10', to: '2030-06-20' });
    });

    it("gives an empty end for Form's onFormSubmit with only a start date", () => {
        const { result } = renderHook(() => useDatePickerRange({ ...OPTIONS, defaultValue: { from: JUNE_10_2030 } }));

        expect(result.current.formValue).toEqual({ from: '2030-06-10', to: '' });
    });

    it("gives an empty start and end for Form's onFormSubmit without a range", () => {
        const { result } = renderHook(() => useDatePickerRange(OPTIONS));

        expect(result.current.formValue).toEqual({ from: '', to: '' });
    });

    it('gives an empty validation input value with only a start date', () => {
        const { result } = renderHook(() => useDatePickerRange({ ...OPTIONS, defaultValue: { from: JUNE_10_2030 } }));

        expect(result.current.validationInputValue).toBe('');
    });

    it('passes required to the validation input', () => {
        const { result } = renderHook(() => useDatePickerRange({ ...OPTIONS, required: true }));

        expect(result.current.validationInputRequired).toBe(true);
    });

    it('opens the calendar on the month of the start date', () => {
        const { result } = renderHook(() =>
            useDatePickerRange({ ...OPTIONS, defaultValue: { from: JUNE_10_2030, to: JULY_2_2030 } }),
        );

        expect(result.current.defaultMonth).toBe(JUNE_10_2030);
    });

    it('reports null when the calendar empties the range', () => {
        const onValueChange = jest.fn();
        const { result } = renderHook(() =>
            useDatePickerRange({ ...OPTIONS, defaultValue: { from: JUNE_10_2030 }, onValueChange }),
        );

        act(() => result.current.dayPickerProps.onSelect?.(undefined as never, JUNE_10_2030, {}, {} as never));

        expect(onValueChange).toHaveBeenCalledExactlyOnceWith(null);
    });

    it('keeps the calendar open when the range is complete', () => {
        const { result } = renderHook(() =>
            useDatePickerRange({ ...OPTIONS, defaultOpen: true, defaultValue: { from: JUNE_10_2030 } }),
        );

        act(() =>
            result.current.dayPickerProps.onSelect?.(
                { from: JUNE_10_2030, to: JUNE_20_2030 } as never,
                JUNE_20_2030,
                {},
                {} as never,
            ),
        );

        expect(result.current.open).toBe(true);
    });

    it('makes the calendar keep the range when not clearable', () => {
        const { result } = renderHook(() => useDatePickerRange({ ...OPTIONS, clearable: false }));

        expect(result.current.dayPickerProps).toHaveProperty('required', true);
    });

    it('lets the calendar empty the range', () => {
        const { result } = renderHook(() => useDatePickerRange(OPTIONS));

        expect(result.current.dayPickerProps).not.toHaveProperty('required');
    });

    it('disables its disabled days alongside maxDate', () => {
        const { result } = renderHook(() =>
            useDatePickerRange({ ...OPTIONS, maxDate: JUNE_20_2030, disabledDays: JUNE_15_2030 }),
        );

        expect(result.current.disabledDays).toEqual([{ after: JUNE_20_2030 }, JUNE_15_2030]);
    });

    it('reports an error when the start date is a disabled day', () => {
        const onErrorChange = jest.fn();
        renderHook(() =>
            useDatePickerRange({
                ...OPTIONS,
                onErrorChange,
                defaultValue: { from: JUNE_10_2030, to: JUNE_20_2030 },
                disabledDays: JUNE_10_2030,
            }),
        );

        expect(onErrorChange).toHaveBeenLastCalledWith(dictionary('datePicker.unavailableDate'));
    });

    it('reports an error when the end date is a disabled day', () => {
        const onErrorChange = jest.fn();
        renderHook(() =>
            useDatePickerRange({
                ...OPTIONS,
                onErrorChange,
                defaultValue: { from: JUNE_10_2030, to: JUNE_20_2030 },
                disabledDays: JUNE_20_2030,
            }),
        );

        expect(onErrorChange).toHaveBeenLastCalledWith(dictionary('datePicker.unavailableDate'));
    });

    it('reports no error for a disabled day between the start and end date', () => {
        const onErrorChange = jest.fn();
        renderHook(() =>
            useDatePickerRange({
                ...OPTIONS,
                onErrorChange,
                defaultValue: { from: JUNE_10_2030, to: JUNE_20_2030 },
                disabledDays: JUNE_15_2030,
            }),
        );

        expect(onErrorChange).toHaveBeenLastCalledWith(undefined);
    });

    it('reports an error when the start date alone is a disabled day', () => {
        const onErrorChange = jest.fn();
        renderHook(() =>
            useDatePickerRange({
                ...OPTIONS,
                onErrorChange,
                defaultValue: { from: JUNE_10_2030 },
                disabledDays: JUNE_10_2030,
            }),
        );

        expect(onErrorChange).toHaveBeenLastCalledWith(dictionary('datePicker.unavailableDate'));
    });

    it('makes the calendar start a new range on a click past a disabled day with excludeDisabled', () => {
        const { result } = renderHook(() => useDatePickerRange({ ...OPTIONS, excludeDisabled: true }));

        expect(result.current.dayPickerProps).toMatchObject({ excludeDisabled: true });
    });

    it('lets a range span disabled days by default', () => {
        const { result } = renderHook(() => useDatePickerRange(OPTIONS));

        expect(result.current.dayPickerProps).not.toMatchObject({ excludeDisabled: true });
    });

    describe('with minDays or maxDays', () => {
        const JUNE_3_2030 = new Date(2030, 5, 3);
        const JUNE_4_2030 = new Date(2030, 5, 4);
        const JUNE_6_2030 = new Date(2030, 5, 6);
        const JUNE_7_2030 = new Date(2030, 5, 7);
        const JUNE_8_2030 = new Date(2030, 5, 8);
        const JUNE_9_2030 = new Date(2030, 5, 9);
        const JUNE_11_2030 = new Date(2030, 5, 11);
        const JUNE_12_2030 = new Date(2030, 5, 12);
        const JUNE_13_2030 = new Date(2030, 5, 13);
        const JUNE_14_2030 = new Date(2030, 5, 14);
        const JUNE_16_2030 = new Date(2030, 5, 16);
        const JUNE_17_2030 = new Date(2030, 5, 17);

        it('disables the days that would make the range longer than maxDays', () => {
            const { result } = renderHook(() =>
                useDatePickerRange({ ...OPTIONS, defaultValue: { from: JUNE_10_2030 }, maxDays: 7 }),
            );

            expect(dateMatchModifiers(JUNE_3_2030, result.current.disabledDays)).toBe(true);
            expect(dateMatchModifiers(JUNE_4_2030, result.current.disabledDays)).toBe(false);
            expect(dateMatchModifiers(JUNE_16_2030, result.current.disabledDays)).toBe(false);
            expect(dateMatchModifiers(JUNE_17_2030, result.current.disabledDays)).toBe(true);
        });

        it('disables the days that would make the range shorter than minDays', () => {
            const { result } = renderHook(() =>
                useDatePickerRange({ ...OPTIONS, defaultValue: { from: JUNE_10_2030 }, minDays: 3 }),
            );

            expect(dateMatchModifiers(JUNE_8_2030, result.current.disabledDays)).toBe(false);
            expect(dateMatchModifiers(JUNE_9_2030, result.current.disabledDays)).toBe(true);
            expect(dateMatchModifiers(JUNE_10_2030, result.current.disabledDays)).toBe(false);
            expect(dateMatchModifiers(JUNE_11_2030, result.current.disabledDays)).toBe(true);
            expect(dateMatchModifiers(JUNE_12_2030, result.current.disabledDays)).toBe(false);
        });

        it('disables every day within minDays of the start date', () => {
            const { result } = renderHook(() =>
                useDatePickerRange({ ...OPTIONS, defaultValue: { from: JUNE_10_2030 }, minDays: 5 }),
            );

            expect(dateMatchModifiers(JUNE_6_2030, result.current.disabledDays)).toBe(false);
            expect(dateMatchModifiers(JUNE_7_2030, result.current.disabledDays)).toBe(true);
            expect(dateMatchModifiers(JUNE_9_2030, result.current.disabledDays)).toBe(true);
            expect(dateMatchModifiers(JUNE_10_2030, result.current.disabledDays)).toBe(false);
            expect(dateMatchModifiers(JUNE_11_2030, result.current.disabledDays)).toBe(true);
            expect(dateMatchModifiers(JUNE_13_2030, result.current.disabledDays)).toBe(true);
            expect(dateMatchModifiers(JUNE_14_2030, result.current.disabledDays)).toBe(false);
        });

        it('disables no days around the start date with a minDays of 2', () => {
            const { result } = renderHook(() =>
                useDatePickerRange({ ...OPTIONS, defaultValue: { from: JUNE_10_2030 }, minDays: 2 }),
            );

            expect(dateMatchModifiers(JUNE_9_2030, result.current.disabledDays)).toBe(false);
            expect(dateMatchModifiers(JUNE_10_2030, result.current.disabledDays)).toBe(false);
            expect(dateMatchModifiers(JUNE_11_2030, result.current.disabledDays)).toBe(false);
        });

        it('disables no days around the start date with a minDays of 1', () => {
            const { result } = renderHook(() =>
                useDatePickerRange({ ...OPTIONS, defaultValue: { from: JUNE_10_2030 }, minDays: 1 }),
            );

            expect(result.current.disabledDays).toEqual([]);
        });

        it('disables no days for their length once the range is complete', () => {
            const { result } = renderHook(() =>
                useDatePickerRange({
                    ...OPTIONS,
                    defaultValue: { from: JUNE_10_2030, to: JUNE_12_2030 },
                    minDays: 3,
                    maxDays: 7,
                }),
            );

            expect(result.current.disabledDays).toEqual([]);
        });

        it('disables no days for their length without a start date', () => {
            const { result } = renderHook(() => useDatePickerRange({ ...OPTIONS, minDays: 3, maxDays: 7 }));

            expect(result.current.disabledDays).toEqual([]);
        });

        it('keeps its own disabled days next to them', () => {
            const { result } = renderHook(() =>
                useDatePickerRange({
                    ...OPTIONS,
                    defaultValue: { from: JUNE_10_2030 },
                    maxDays: 7,
                    disabledDays: JUNE_12_2030,
                }),
            );

            expect(dateMatchModifiers(JUNE_12_2030, result.current.disabledDays)).toBe(true);
            expect(dateMatchModifiers(JUNE_17_2030, result.current.disabledDays)).toBe(true);
        });

        it("doesn't count the days for their length as unavailable", () => {
            const onErrorChange = jest.fn();
            renderHook(() =>
                useDatePickerRange({ ...OPTIONS, onErrorChange, defaultValue: { from: JUNE_10_2030 }, minDays: 3 }),
            );

            expect(onErrorChange).toHaveBeenLastCalledWith(undefined);
        });

        it('makes the calendar start a new range on a click on a complete range', () => {
            const { result } = renderHook(() => useDatePickerRange({ ...OPTIONS, maxDays: 7 }));

            expect(result.current.dayPickerProps).toMatchObject({ resetOnSelect: true });
        });

        it('makes the calendar refuse a one-day range with a minDays above 1', () => {
            const { result } = renderHook(() => useDatePickerRange({ ...OPTIONS, minDays: 3 }));

            expect(result.current.dayPickerProps).toMatchObject({ resetOnSelect: true, min: 2 });
        });

        it('lets the calendar make a one-day range with a minDays of 1', () => {
            const { result } = renderHook(() => useDatePickerRange({ ...OPTIONS, minDays: 1 }));

            expect(result.current.dayPickerProps).toMatchObject({ min: undefined });
        });

        it('lets a click change a complete range without them', () => {
            const { result } = renderHook(() => useDatePickerRange(OPTIONS));

            expect(result.current.dayPickerProps).toMatchObject({ resetOnSelect: false });
        });
    });

    it('passes the calendar options on to the calendar, not the trigger', () => {
        const calendarProps = {
            showWeekNumber: true,
            fixedWeeks: true,
            showOutsideDays: true,
            numberOfMonths: 2,
            footer: 'Weekends are not available.',
        };
        const { result } = renderHook(() => useDatePickerRange({ ...OPTIONS, ...calendarProps }));

        expect(result.current.calendarProps).toEqual(calendarProps);
        expect(result.current.triggerProps).toEqual({});
    });
});
