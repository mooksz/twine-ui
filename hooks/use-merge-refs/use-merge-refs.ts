import { type Ref, type RefCallback, useCallback } from 'react';

type PossibleRef<TElement> = Ref<TElement> | undefined;

// Returns what detaches the ref again.
function attachRef<TElement>(ref: PossibleRef<TElement>, element: TElement | null) {
    if (typeof ref === 'function') {
        const cleanup = ref(element);

        return typeof cleanup === 'function' ? cleanup : () => ref(null);
    }

    if (ref) ref.current = element;

    return () => {
        if (ref) ref.current = null;
    };
}

/** Puts two refs on one element. They're only attached again when one of them changes, not on every render. */
export function useMergeRefs<TElement>(
    firstRef: PossibleRef<TElement>,
    secondRef: PossibleRef<TElement>,
): RefCallback<TElement> {
    return useCallback(
        element => {
            const detachFirstRef = attachRef(firstRef, element);
            const detachSecondRef = attachRef(secondRef, element);

            return () => {
                detachFirstRef();
                detachSecondRef();
            };
        },
        [firstRef, secondRef],
    );
}
