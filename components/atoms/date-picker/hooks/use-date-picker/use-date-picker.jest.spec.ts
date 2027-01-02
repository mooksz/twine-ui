// Generated from use-date-picker.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { act, renderHook } from '@testing-library/react';
import { createElement, type PropsWithChildren } from 'react';
import { DICTIONARIES } from '@/dictionary/dictionaries';
import { ControlErrorContext } from '../../../form-field/form-field-root/control-error-context';
import { useDatePicker } from './use-date-picker';

const { t } = DICTIONARIES.en;

const JUNE_10_2030 = new Date(2030, 5, 10);
const JUNE_15_2030 = new Date(2030, 5, 15);
const JUNE_20_2030 = new Date(2030, 5, 20);

type Options = Parameters<typeof useDatePicker<Date | null>>[0];

const OPTIONS: Options = {
    value: undefined,
    defaultValue: null,
    emptyValue: null,
    hasValue: date => date !== null,
    selectedValueToDates: date => (date ? [date] : []),
    onValueChange: undefined,
    minDate: undefined,
    maxDate: undefined,
    defaultOpen: false,
    clearable: true,
    disabled: false,
};

describe('useDatePicker', () => {
    it('starts with the default value', () => {
        const { result } = renderHook(() => useDatePicker({ ...OPTIONS, defaultValue: JUNE_15_2030 }));

        expect(result.current.selected).toBe(JUNE_15_2030);
    });

    it('takes a controlled value over the default value', () => {
        const { result } = renderHook(() =>
            useDatePicker({ ...OPTIONS, value: JUNE_20_2030, defaultValue: JUNE_15_2030 }),
        );

        expect(result.current.selected).toBe(JUNE_20_2030);
    });

    it('keeps a selected value', () => {
        const { result } = renderHook(() => useDatePicker(OPTIONS));

        act(() => result.current.select(JUNE_15_2030));

        expect(result.current.selected).toBe(JUNE_15_2030);
    });

    it('reports a selected value to onValueChange', () => {
        const onValueChange = jest.fn();
        const { result } = renderHook(() => useDatePicker({ ...OPTIONS, onValueChange }));

        act(() => result.current.select(JUNE_15_2030));

        expect(onValueChange).toHaveBeenCalledTimes(1);
        expect(onValueChange).toHaveBeenCalledWith(JUNE_15_2030);
    });

    it('empties the value on clear', () => {
        const { result } = renderHook(() => useDatePicker({ ...OPTIONS, defaultValue: JUNE_15_2030 }));

        act(() => result.current.clear());

        expect(result.current.selected).toBeNull();
    });

    it('reports the empty value to onValueChange on clear', () => {
        const onValueChange = jest.fn();
        const { result } = renderHook(() => useDatePicker({ ...OPTIONS, defaultValue: JUNE_15_2030, onValueChange }));

        act(() => result.current.clear());

        expect(onValueChange).toHaveBeenCalledTimes(1);
        expect(onValueChange).toHaveBeenCalledWith(null);
    });

    it('starts open with defaultOpen', () => {
        const { result } = renderHook(() => useDatePicker({ ...OPTIONS, defaultOpen: true }));

        expect(result.current.open).toBe(true);
    });

    it('closes through setOpen', () => {
        const { result } = renderHook(() => useDatePicker({ ...OPTIONS, defaultOpen: true }));

        act(() => result.current.setOpen(false));

        expect(result.current.open).toBe(false);
    });

    it('shows the clear button with a value', () => {
        const { result } = renderHook(() => useDatePicker({ ...OPTIONS, defaultValue: JUNE_15_2030 }));

        expect(result.current.showClearButton).toBe(true);
    });

    it('hides the clear button without a value', () => {
        const { result } = renderHook(() => useDatePicker(OPTIONS));

        expect(result.current.showClearButton).toBe(false);
    });

    it('hides the clear button when not clearable', () => {
        const { result } = renderHook(() =>
            useDatePicker({ ...OPTIONS, defaultValue: JUNE_15_2030, clearable: false }),
        );

        expect(result.current.showClearButton).toBe(false);
    });

    it('hides the clear button while disabled', () => {
        const { result } = renderHook(() => useDatePicker({ ...OPTIONS, defaultValue: JUNE_15_2030, disabled: true }));

        expect(result.current.showClearButton).toBe(false);
    });

    it('limits the calendar to minDate and maxDate', () => {
        const { result } = renderHook(() =>
            useDatePicker({ ...OPTIONS, minDate: JUNE_10_2030, maxDate: JUNE_20_2030 }),
        );

        expect(result.current).toMatchObject({
            startMonth: JUNE_10_2030,
            endMonth: JUNE_20_2030,
            unavailableDays: [{ before: JUNE_10_2030 }, { after: JUNE_20_2030 }],
        });
    });

    it('disables the days in disabledDays', () => {
        const { result } = renderHook(() => useDatePicker({ ...OPTIONS, disabledDays: { dayOfWeek: [0, 6] } }));

        expect(result.current.unavailableDays).toEqual([{ dayOfWeek: [0, 6] }]);
    });

    it('disables a list of disabled days', () => {
        const { result } = renderHook(() =>
            useDatePicker({ ...OPTIONS, disabledDays: [JUNE_15_2030, { dayOfWeek: [0] }] }),
        );

        expect(result.current.unavailableDays).toEqual([JUNE_15_2030, { dayOfWeek: [0] }]);
    });

    it('disables the days in disabledDays alongside minDate and maxDate', () => {
        const { result } = renderHook(() =>
            useDatePicker({ ...OPTIONS, minDate: JUNE_10_2030, maxDate: JUNE_20_2030, disabledDays: JUNE_15_2030 }),
        );

        expect(result.current.unavailableDays).toEqual([
            { before: JUNE_10_2030 },
            { after: JUNE_20_2030 },
            JUNE_15_2030,
        ]);
    });

    it('leaves the calendar open-ended without minDate and maxDate', () => {
        const { result } = renderHook(() => useDatePicker(OPTIONS));

        expect(result.current.unavailableDays).toEqual([]);
    });

    it('reports an error when a chosen date is a disabled day', () => {
        const onErrorChange = jest.fn();
        renderHook(() =>
            useDatePicker({ ...OPTIONS, onErrorChange, defaultValue: JUNE_15_2030, disabledDays: JUNE_15_2030 }),
        );

        expect(onErrorChange).toHaveBeenLastCalledWith(t('datePicker.unavailableDate'));
    });

    it('reports an error when a chosen date is before minDate', () => {
        const onErrorChange = jest.fn();
        renderHook(() =>
            useDatePicker({ ...OPTIONS, onErrorChange, defaultValue: JUNE_10_2030, minDate: JUNE_15_2030 }),
        );

        expect(onErrorChange).toHaveBeenLastCalledWith(t('datePicker.unavailableDate'));
    });

    it('reports no error when the chosen dates are available', () => {
        const onErrorChange = jest.fn();
        renderHook(() =>
            useDatePicker({ ...OPTIONS, onErrorChange, defaultValue: JUNE_15_2030, disabledDays: JUNE_20_2030 }),
        );

        expect(onErrorChange).toHaveBeenLastCalledWith(undefined);
    });

    it('reports no error without a chosen date', () => {
        const onErrorChange = jest.fn();
        renderHook(() => useDatePicker({ ...OPTIONS, onErrorChange, disabledDays: JUNE_20_2030 }));

        expect(onErrorChange).toHaveBeenLastCalledWith(undefined);
    });

    it("reports an error to its FormField, and none once it's cleared", () => {
        const setControlError = jest.fn();
        const { result } = renderHook(
            () => useDatePicker({ ...OPTIONS, defaultValue: JUNE_15_2030, disabledDays: JUNE_15_2030 }),
            {
                wrapper: ({ children }: PropsWithChildren) =>
                    createElement(ControlErrorContext, { value: { setControlError } }, children),
            },
        );

        expect(setControlError).toHaveBeenLastCalledWith({
            id: expect.any(String),
            error: t('datePicker.unavailableDate'),
        });

        act(() => result.current.clear());

        expect(setControlError).toHaveBeenLastCalledWith({ id: expect.any(String), error: undefined });
    });
});
