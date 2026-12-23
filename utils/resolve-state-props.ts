import { isFunc } from './is-func';

type StateProps<Props, State> = Props | ((state: State) => Props);
type OptionalStateProps<Props, State> = Props | ((state: State) => Props | undefined) | undefined;

type ResolveStatePropsOptions<Props, State> = {
    props: Props;
    state: State;
};

/** Without props, or with a callback that can return nothing, every prop of the result is optional. */
export function resolveStateProps<Props extends object, State>(
    options: ResolveStatePropsOptions<StateProps<Props, State>, State>,
): Props;
export function resolveStateProps<Props extends object, State>(
    options: ResolveStatePropsOptions<OptionalStateProps<Props, State>, State>,
): Partial<Props>;
export function resolveStateProps<Props extends object, State>(
    options: ResolveStatePropsOptions<OptionalStateProps<Props, State>, State>,
): Partial<Props> {
    const { props, state } = options;

    return (isFunc(props) ? props(state) : props) ?? {};
}
