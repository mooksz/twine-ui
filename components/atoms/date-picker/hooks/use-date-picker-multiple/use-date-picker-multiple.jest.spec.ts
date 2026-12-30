// Generated from use-date-picker-multiple.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { act, renderHook } from '@testing-library/react';
import { dateMatchModifiers } from 'react-day-picker';
import { t } from '@/dictionary/dictionary';
import { useDatePickerMultiple } from './use-date-picker-multiple';

const JUNE_10_2030 = new Date(2030, 5, 10);
const JUNE_15_2030 = new Date(2030, 5, 15);
const JUNE_20_2030 = new Date(2030, 5, 20);

type Options = Parameters<typeof useDatePickerMultiple>[0];

const OPTIONS: Options = {
    mode: 'multiple',
    defaultOpen: false,
    clearable: true,
    countLabel: ({ count }: { count: number }) => `${count} ${count === 1 ? 'day' : 'days'}`,
};

describe('useDatePickerMultiple', () => {
    it('lists the chosen dates as its formatted value', () => {
        const { result } = renderHook(() =>
            useDatePickerMultiple({ ...OPTIONS, defaultValue: [JUNE_10_2030, JUNE_15_2030, JUNE_20_2030] }),
        );

        expect(result.current.formattedValue).toBe('June 10, 2030, June 15, 2030, and June 20, 2030');
    });

    it('counts the chosen dates as its formatted value with showCount', () => {
        const { result } = renderHook(() =>
            useDatePickerMultiple({ ...OPTIONS, showCount: true, defaultValue: [JUNE_10_2030, JUNE_15_2030] }),
        );

        expect(result.current.formattedValue).toBe('2 days');
    });

    it('counts one chosen date in the singular with showCount', () => {
        const { result } = renderHook(() =>
            useDatePickerMultiple({ ...OPTIONS, showCount: true, defaultValue: [JUNE_10_2030] }),
        );

        expect(result.current.formattedValue).toBe('1 day');
    });

    it('has no formatted value without chosen dates', () => {
        const { result } = renderHook(() => useDatePickerMultiple({ ...OPTIONS, showCount: true }));

        expect(result.current.formattedValue).toBeUndefined();
    });

    it('gives a value input per chosen date', () => {
        const { result } = renderHook(() =>
            useDatePickerMultiple({ ...OPTIONS, name: 'date', defaultValue: [JUNE_10_2030, JUNE_20_2030] }),
        );

        expect(result.current.valueInputs).toEqual([
            { name: 'date', value: '2030-06-10' },
            { name: 'date', value: '2030-06-20' },
        ]);
    });

    it('gives one empty value input without chosen dates', () => {
        const { result } = renderHook(() => useDatePickerMultiple({ ...OPTIONS, name: 'date' }));

        expect(result.current.valueInputs).toEqual([{ name: 'date', value: '' }]);
    });

    it('gives no value inputs without a name', () => {
        const { result } = renderHook(() => useDatePickerMultiple({ ...OPTIONS, defaultValue: [JUNE_10_2030] }));

        expect(result.current.valueInputs).toEqual([]);
    });

    it('gives the chosen dates as YYYY-MM-DD, separated by commas, under its name', () => {
        const { result } = renderHook(() =>
            useDatePickerMultiple({ ...OPTIONS, name: 'date', defaultValue: [JUNE_10_2030, JUNE_20_2030] }),
        );

        expect(result.current).toMatchObject({
            validationInputName: 'date',
            validationInputValue: '2030-06-10,2030-06-20',
        });
    });

    it("gives the chosen dates as YYYY-MM-DD in an array for Form's onFormSubmit", () => {
        const { result } = renderHook(() =>
            useDatePickerMultiple({ ...OPTIONS, defaultValue: [JUNE_10_2030, JUNE_20_2030] }),
        );

        expect(result.current.formValue).toEqual(['2030-06-10', '2030-06-20']);
    });

    it("gives an empty array for Form's onFormSubmit without chosen dates", () => {
        const { result } = renderHook(() => useDatePickerMultiple(OPTIONS));

        expect(result.current.formValue).toEqual([]);
    });

    it('gives an empty validation input value without chosen dates', () => {
        const { result } = renderHook(() => useDatePickerMultiple(OPTIONS));

        expect(result.current.validationInputValue).toBe('');
    });

    it('passes required to the validation input', () => {
        const { result } = renderHook(() => useDatePickerMultiple({ ...OPTIONS, required: true }));

        expect(result.current.validationInputRequired).toBe(true);
    });

    it('opens the calendar on the month of the first chosen date', () => {
        const { result } = renderHook(() =>
            useDatePickerMultiple({ ...OPTIONS, defaultValue: [JUNE_10_2030, JUNE_20_2030] }),
        );

        expect(result.current.defaultMonth).toBe(JUNE_10_2030);
    });

    it('reports the dates the calendar chooses', () => {
        const onValueChange = jest.fn();
        const { result } = renderHook(() => useDatePickerMultiple({ ...OPTIONS, onValueChange }));

        act(() => result.current.dayPickerProps.onSelect?.([JUNE_10_2030] as never, JUNE_10_2030, {}, {} as never));

        expect(onValueChange).toHaveBeenCalledTimes(1);
        expect(onValueChange).toHaveBeenCalledWith([JUNE_10_2030]);
    });

    it('reports an empty list when the calendar empties the dates', () => {
        const onValueChange = jest.fn();
        const { result } = renderHook(() =>
            useDatePickerMultiple({ ...OPTIONS, defaultValue: [JUNE_10_2030], onValueChange }),
        );

        act(() => result.current.dayPickerProps.onSelect?.(undefined as never, JUNE_10_2030, {}, {} as never));

        expect(onValueChange).toHaveBeenCalledTimes(1);
        expect(onValueChange).toHaveBeenCalledWith([]);
    });

    it('empties the chosen dates when the calendar passes no dates', () => {
        const { result } = renderHook(() => useDatePickerMultiple({ ...OPTIONS, defaultValue: [JUNE_10_2030] }));

        act(() => result.current.dayPickerProps.onSelect?.(undefined as never, JUNE_10_2030, {}, {} as never));

        expect(result.current.dayPickerProps.selected).toEqual([]);
    });

    it('keeps the calendar open when a day is chosen', () => {
        const { result } = renderHook(() => useDatePickerMultiple({ ...OPTIONS, defaultOpen: true }));

        act(() => result.current.dayPickerProps.onSelect?.([JUNE_10_2030] as never, JUNE_10_2030, {}, {} as never));

        expect(result.current.open).toBe(true);
    });

    it('makes the calendar keep the last chosen day when not clearable', () => {
        const { result } = renderHook(() => useDatePickerMultiple({ ...OPTIONS, clearable: false }));

        expect(result.current.dayPickerProps).toHaveProperty('required', true);
    });

    it('lets the calendar take the last chosen day off', () => {
        const { result } = renderHook(() => useDatePickerMultiple(OPTIONS));

        expect(result.current.dayPickerProps).not.toHaveProperty('required');
    });

    it('disables its disabled days alongside maxDate', () => {
        const { result } = renderHook(() =>
            useDatePickerMultiple({ ...OPTIONS, maxDate: JUNE_20_2030, disabledDays: JUNE_15_2030 }),
        );

        expect(result.current.disabledDays).toEqual([{ after: JUNE_20_2030 }, JUNE_15_2030]);
    });

    it('reports an error when one of the chosen dates is a disabled day', () => {
        const onErrorChange = jest.fn();
        renderHook(() =>
            useDatePickerMultiple({
                ...OPTIONS,
                onErrorChange,
                defaultValue: [JUNE_10_2030, JUNE_20_2030],
                disabledDays: JUNE_20_2030,
            }),
        );

        expect(onErrorChange).toHaveBeenLastCalledWith(t('datePicker.unavailableDate'));
    });

    it('reports no error when every chosen date is available', () => {
        const onErrorChange = jest.fn();
        renderHook(() =>
            useDatePickerMultiple({
                ...OPTIONS,
                onErrorChange,
                defaultValue: [JUNE_10_2030, JUNE_20_2030],
                disabledDays: JUNE_15_2030,
            }),
        );

        expect(onErrorChange).toHaveBeenLastCalledWith(undefined);
    });

    it('disables the days that are not chosen once maxDays dates are chosen', () => {
        const { result } = renderHook(() =>
            useDatePickerMultiple({ ...OPTIONS, defaultValue: [JUNE_10_2030, JUNE_20_2030], maxDays: 2 }),
        );

        expect(dateMatchModifiers(JUNE_15_2030, result.current.disabledDays)).toBe(true);
        expect(dateMatchModifiers(JUNE_10_2030, result.current.disabledDays)).toBe(false);
    });

    it('keeps every day available while fewer than maxDays dates are chosen', () => {
        const { result } = renderHook(() =>
            useDatePickerMultiple({ ...OPTIONS, defaultValue: [JUNE_10_2030], maxDays: 2 }),
        );

        expect(result.current.disabledDays).toEqual([]);
    });

    it('makes the calendar keep minDays dates', () => {
        const { result } = renderHook(() => useDatePickerMultiple({ ...OPTIONS, minDays: 2 }));

        expect(result.current.dayPickerProps).toMatchObject({ min: 2 });
    });

    it('passes the calendar options on to the calendar, not the trigger', () => {
        const calendarProps = {
            showWeekNumber: true,
            fixedWeeks: true,
            showOutsideDays: true,
            numberOfMonths: 2,
            footer: 'Weekends are not available.',
        };
        const { result } = renderHook(() => useDatePickerMultiple({ ...OPTIONS, ...calendarProps }));

        expect(result.current.calendarProps).toEqual(calendarProps);
        expect(result.current.triggerProps).toEqual({});
    });
});
