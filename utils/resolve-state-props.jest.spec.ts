// Generated from resolve-state-props.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { resolveStateProps } from './resolve-state-props';

type State = { pressed: boolean };
type ButtonProps = { id?: string; title?: string };

const PRESSED: State = { pressed: true };
const NOT_PRESSED: State = { pressed: false };

function pickPressedProps(state: State): ButtonProps | undefined {
    return state.pressed ? { id: 'pressed' } : undefined;
}

describe('resolveStateProps', () => {
    it('returns an object as it is', () => {
        const props: ButtonProps = { id: 'custom', title: 'Custom' };

        expect(resolveStateProps({ props, state: PRESSED })).toBe(props);
    });

    it('calls a callback with the state and returns its result', () => {
        const { id } = resolveStateProps({ props: pickPressedProps, state: PRESSED });

        expect(id).toBe('pressed');
    });

    it('returns an empty object without props', () => {
        expect(resolveStateProps({ props: undefined, state: PRESSED })).toEqual({});
    });

    it('returns an empty object when the callback returns nothing', () => {
        expect(resolveStateProps({ props: pickPressedProps, state: NOT_PRESSED })).toEqual({});
    });
});
