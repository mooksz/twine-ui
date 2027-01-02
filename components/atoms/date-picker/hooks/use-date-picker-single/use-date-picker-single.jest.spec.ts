// Generated from use-date-picker-single.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { act, renderHook } from '@testing-library/react';
import { DICTIONARIES } from '@/dictionary/dictionaries';
import { useDatePickerSingle } from './use-date-picker-single';

const { t } = DICTIONARIES.en;

const JUNE_15_2030 = new Date(2030, 5, 15);
const JUNE_20_2030 = new Date(2030, 5, 20);

type Options = Parameters<typeof useDatePickerSingle>[0];

const OPTIONS: Options = { mode: 'single', defaultOpen: false, clearable: true };

describe('useDatePickerSingle', () => {
    it('formats the chosen date as its formatted value', () => {
        const { result } = renderHook(() => useDatePickerSingle({ ...OPTIONS, defaultValue: JUNE_15_2030 }));

        expect(result.current.formattedValue).toBe('June 15, 2030');
    });

    it('has no formatted value without a date', () => {
        const { result } = renderHook(() => useDatePickerSingle(OPTIONS));

        expect(result.current.formattedValue).toBeUndefined();
    });

    it('gives the chosen date as YYYY-MM-DD under its name', () => {
        const { result } = renderHook(() =>
            useDatePickerSingle({ ...OPTIONS, name: 'date', defaultValue: JUNE_15_2030 }),
        );

        expect(result.current).toMatchObject({
            validationInputName: 'date',
            validationInputInFormData: true,
            validationInputValue: '2030-06-15',
        });
    });

    it('gives an empty validation input value without a date', () => {
        const { result } = renderHook(() => useDatePickerSingle(OPTIONS));

        expect(result.current.validationInputValue).toBe('');
    });

    it('passes required to the validation input', () => {
        const { result } = renderHook(() => useDatePickerSingle({ ...OPTIONS, required: true }));

        expect(result.current.validationInputRequired).toBe(true);
    });

    it('has no value inputs of its own', () => {
        const { result } = renderHook(() =>
            useDatePickerSingle({ ...OPTIONS, name: 'date', defaultValue: JUNE_15_2030 }),
        );

        expect(result.current).not.toHaveProperty('valueInputs');
    });

    it('opens the calendar on the month of the chosen date', () => {
        const { result } = renderHook(() => useDatePickerSingle({ ...OPTIONS, defaultValue: JUNE_15_2030 }));

        expect(result.current.defaultMonth).toBe(JUNE_15_2030);
    });

    it('closes the calendar when a day is chosen', () => {
        const { result } = renderHook(() => useDatePickerSingle({ ...OPTIONS, defaultOpen: true }));

        act(() => result.current.dayPickerProps.onSelect?.(JUNE_20_2030 as never, JUNE_20_2030, {}, {} as never));

        expect(result.current.open).toBe(false);
    });

    it('keeps the calendar open when the chosen day is taken off', () => {
        const { result } = renderHook(() =>
            useDatePickerSingle({ ...OPTIONS, defaultOpen: true, defaultValue: JUNE_15_2030 }),
        );

        act(() => result.current.dayPickerProps.onSelect?.(undefined as never, JUNE_15_2030, {}, {} as never));

        expect(result.current.open).toBe(true);
    });

    it('reports null when the chosen day is taken off', () => {
        const onValueChange = jest.fn();
        const { result } = renderHook(() =>
            useDatePickerSingle({ ...OPTIONS, defaultValue: JUNE_15_2030, onValueChange }),
        );

        act(() => result.current.dayPickerProps.onSelect?.(undefined as never, JUNE_15_2030, {}, {} as never));

        expect(onValueChange).toHaveBeenCalledTimes(1);
        expect(onValueChange).toHaveBeenCalledWith(null);
    });

    it('lets the calendar take the chosen day off', () => {
        const { result } = renderHook(() => useDatePickerSingle(OPTIONS));

        expect(result.current.dayPickerProps).not.toHaveProperty('required');
    });

    it('makes the calendar keep the chosen day when not clearable', () => {
        const { result } = renderHook(() => useDatePickerSingle({ ...OPTIONS, clearable: false }));

        expect(result.current.dayPickerProps).toHaveProperty('required', true);
    });

    it('disables its disabled days alongside maxDate', () => {
        const { result } = renderHook(() =>
            useDatePickerSingle({ ...OPTIONS, maxDate: JUNE_20_2030, disabledDays: JUNE_15_2030 }),
        );

        expect(result.current.disabledDays).toEqual([{ after: JUNE_20_2030 }, JUNE_15_2030]);
    });

    it('reports an error when the chosen date is a disabled day', () => {
        const onErrorChange = jest.fn();
        renderHook(() =>
            useDatePickerSingle({ ...OPTIONS, onErrorChange, defaultValue: JUNE_15_2030, disabledDays: JUNE_15_2030 }),
        );

        expect(onErrorChange).toHaveBeenLastCalledWith(t('datePicker.unavailableDate'));
    });

    it('reports no error when the chosen date is available', () => {
        const onErrorChange = jest.fn();
        renderHook(() =>
            useDatePickerSingle({ ...OPTIONS, onErrorChange, defaultValue: JUNE_15_2030, disabledDays: JUNE_20_2030 }),
        );

        expect(onErrorChange).toHaveBeenLastCalledWith(undefined);
    });

    it('passes the calendar options on to the calendar, not the trigger', () => {
        const calendarProps = {
            showWeekNumber: true,
            fixedWeeks: true,
            showOutsideDays: true,
            numberOfMonths: 2,
            captionLayout: 'dropdown' as const,
            footer: 'Weekends are not available.',
        };
        const { result } = renderHook(() => useDatePickerSingle({ ...OPTIONS, ...calendarProps }));

        expect(result.current.calendarProps).toEqual(calendarProps);
        expect(result.current.triggerProps).toEqual({});
    });
});
