import { isFunc } from './is-func';

/** An object that isn't a function: every function has a `call`. */
type PropsObject = object & { call?: never };

type StateProps<Props, State> = Props | ((state: State) => Props);
type OptionalStateProps<Props, State> = Props | ((state: State) => Props | undefined) | undefined;

type ResolveStatePropsOptions<PropsOrCallback, State> = {
    props: PropsOrCallback;
    state: State;
};

export function resolveStateProps<Props extends PropsObject, State>(
    options: ResolveStatePropsOptions<StateProps<Props, State>, State>,
): Props;
/** Without props, or with a callback that can return nothing, every prop of the result is optional. */
export function resolveStateProps<Props extends PropsObject, State>(
    options: ResolveStatePropsOptions<OptionalStateProps<Props, State>, State>,
): Partial<Props>;
export function resolveStateProps<Props extends PropsObject, State>(
    options: ResolveStatePropsOptions<OptionalStateProps<Props, State>, State>,
): Partial<Props> {
    const { props, state } = options;

    return (isFunc(props) ? props(state) : props) ?? {};
}
