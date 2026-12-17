// Generated from resolve-state-class-name.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { describe, expect, it } from '@jest/globals';
import { resolveStateClassName } from './resolve-state-class-name';

type State = { pressed: boolean };

const PRESSED: State = { pressed: true };
const NOT_PRESSED: State = { pressed: false };

function pickPressedClassName(state: State) {
    return state.pressed ? 'pressed' : undefined;
}

describe('resolveStateClassName', () => {
    it('returns a string as it is', () => {
        expect(resolveStateClassName({ className: 'custom', state: PRESSED })).toBe('custom');
    });

    it('returns undefined without a className', () => {
        expect(resolveStateClassName({ className: undefined, state: PRESSED })).toBeUndefined();
    });

    it('calls a callback with the state and returns its result', () => {
        expect(resolveStateClassName({ className: pickPressedClassName, state: PRESSED })).toBe('pressed');
    });

    it('returns undefined when the callback does', () => {
        expect(resolveStateClassName({ className: pickPressedClassName, state: NOT_PRESSED })).toBeUndefined();
    });
});
