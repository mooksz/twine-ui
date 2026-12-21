import { isFunc } from './is-func';

type ClassName<State> = string | ((state: State) => string | undefined) | undefined;

type ResolveStateClassNameOptions<State> = {
    className: ClassName<State>;
    state: State;
};

export function resolveStateClassName<State>(options: ResolveStateClassNameOptions<State>) {
    const { className, state } = options;

    return isFunc(className) ? className(state) : className;
}
