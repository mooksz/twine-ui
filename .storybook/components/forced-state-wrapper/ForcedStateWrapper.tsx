import type { ReactNode } from 'react';
import type { InteractionState } from '../../types/interaction-state';
import css from './ForcedStateWrapper.module.scss';

type ForcedStateWrapperProps = {
    state: InteractionState;
    children: ReactNode;
};

/**
 * Puts `data-state` on a wrapping element, for a component that renders no
 * element of its own to put it on (Select's root renders none). Point the
 * story's `pseudo` parameter at the element inside, e.g.
 * `[data-state="focus"] [role="combobox"]`.
 */
export function ForcedStateWrapper(props: Readonly<ForcedStateWrapperProps>) {
    const { state, children } = props;

    return (
        <div className={css['forced-state-wrapper']} data-state={state} data-story-helper="unwrap">
            {children}
        </div>
    );
}
