// Generated from control-error-context.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { renderHook } from '@testing-library/react';
import { createElement, use, type PropsWithChildren } from 'react';
import { ControlErrorContext } from './control-error-context';

const CONTROL_ERROR = 'This date is not available.';

describe('ControlErrorContext', () => {
    it("gives the control's errors of the surrounding field", () => {
        const { result } = renderHook(() => use(ControlErrorContext), {
            wrapper: ({ children }: PropsWithChildren) =>
                createElement(ControlErrorContext, { value: { controlErrors: [CONTROL_ERROR] } }, children),
        });

        expect(result.current.controlErrors).toEqual([CONTROL_ERROR]);
    });

    it('has no errors outside a FormField', () => {
        const { result } = renderHook(() => use(ControlErrorContext));

        expect(result.current.controlErrors).toBeUndefined();
    });
});
