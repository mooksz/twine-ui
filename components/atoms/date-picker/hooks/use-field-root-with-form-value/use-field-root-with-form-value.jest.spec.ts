// Generated from use-field-root-with-form-value.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { renderHook } from '@testing-library/react';
import { FieldRootContext, type FieldRootContextType } from '@base-ui/react/internals/field-root-context';
import { createElement, type ReactNode } from 'react';
import { useFieldRootWithFormValue } from './use-field-root-with-form-value';

const SOURCE = Symbol('control');
const VALIDATION = {} as FieldRootContextType['validation'];
const REGISTRATION = {
    controlRef: { current: null },
    id: 'control',
    value: '2030-06-10,2030-06-20',
    getValue: () => '2030-06-10,2030-06-20',
};

function renderWithFieldRoot(formValue: string[]) {
    const registerFieldControl = jest.fn();
    const fieldRootContext = { registerFieldControl, validation: VALIDATION } as unknown as FieldRootContextType;
    const wrapper = ({ children }: { children: ReactNode }) =>
        createElement(FieldRootContext, { value: fieldRootContext }, children);
    const hook = renderHook((value: string[]) => useFieldRootWithFormValue(value), {
        wrapper,
        initialProps: formValue,
    });

    return { ...hook, registerFieldControl };
}

describe('useFieldRootWithFormValue', () => {
    it('registers the control with a getter that gives the form value', () => {
        const { result, registerFieldControl } = renderWithFieldRoot(['2030-06-10', '2030-06-20']);

        result.current.registerFieldControl(SOURCE, REGISTRATION);
        const registration = registerFieldControl.mock.lastCall?.[1];

        expect(registration.getValue()).toEqual(['2030-06-10', '2030-06-20']);
    });

    it('keeps the rest of the registration', () => {
        const { result, registerFieldControl } = renderWithFieldRoot([]);

        result.current.registerFieldControl(SOURCE, REGISTRATION);

        expect(registerFieldControl).toHaveBeenCalledTimes(1);
        expect(registerFieldControl).toHaveBeenCalledWith(
            SOURCE,
            expect.objectContaining({ controlRef: REGISTRATION.controlRef, id: 'control', value: REGISTRATION.value }),
        );
    });

    it('gives the latest form value after a rerender', () => {
        const { result, rerender, registerFieldControl } = renderWithFieldRoot(['2030-06-10']);

        result.current.registerFieldControl(SOURCE, REGISTRATION);
        rerender(['2030-06-10', '2030-06-20']);
        const registration = registerFieldControl.mock.lastCall?.[1];

        expect(registration.getValue()).toEqual(['2030-06-10', '2030-06-20']);
    });

    it('passes an unregistration on as is', () => {
        const { result, registerFieldControl } = renderWithFieldRoot([]);

        result.current.registerFieldControl(SOURCE, undefined);

        expect(registerFieldControl).toHaveBeenCalledTimes(1);
        expect(registerFieldControl).toHaveBeenCalledWith(SOURCE, undefined);
    });

    it('keeps the rest of the Field context', () => {
        const { result } = renderWithFieldRoot([]);

        expect(result.current.validation).toBe(VALIDATION);
    });
});
