type ResolveStatePropsOptions<Props, State> = {
    props: Props | ((state: State) => Props);
    state: State;
};

export function resolveStateProps<Props extends object | undefined, State>(
    options: ResolveStatePropsOptions<Props, State>,
): Props {
    const { props, state } = options;

    return typeof props === 'function' ? props(state) : props;
}
