import type { ReactNode } from 'react';
import { INTERACTION_STATES } from '../../consts/interaction-states';
import type { InteractionState } from '../../types/interaction-state';
import { LabeledExample } from '../labeled-example/LabeledExample';

type InteractionStateExamplesProps = {
    renderExample: (state: InteractionState) => ReactNode;
};

/** An example per interaction state, each captioned with its state. */
export function InteractionStateExamples(props: Readonly<InteractionStateExamplesProps>) {
    const { renderExample } = props;

    return INTERACTION_STATES.map(state => (
        <LabeledExample key={state} label={state}>
            {renderExample(state)}
        </LabeledExample>
    ));
}
