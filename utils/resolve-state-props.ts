import { isFunc } from './is-func';

type ResolveStatePropsOptions<Props, State> = {
    props: Props | ((state: State) => Props);
    state: State;
};

export function resolveStateProps<Props, State>(options: ResolveStatePropsOptions<Props, State>): Props {
    const { props, state } = options;

    return isFunc(props) ? props(state) : props;
}
