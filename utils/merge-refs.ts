import type { Ref, RefCallback } from 'react';
import { isFunc } from './is-func';

type PossibleRef<TElement> = Ref<TElement> | undefined;

// Returns what detaches the ref again.
function attachRef<TElement>(ref: PossibleRef<TElement>, element: TElement | null) {
    if (isFunc(ref)) {
        const cleanup = ref(element);

        return isFunc(cleanup) ? cleanup : () => ref(null);
    }

    if (ref) ref.current = element;

    return () => {
        if (ref) ref.current = null;
    };
}

/**
 * Puts several refs on one element: `<div ref={mergeRefs(ownRef, ref)} />`.
 *
 * Each call returns a new function, so React detaches and attaches every ref again on each render. Wrap it in `useMemo`
 * to attach them once.
 */
export function mergeRefs<TElement>(...refs: PossibleRef<TElement>[]): RefCallback<TElement> {
    return element => {
        const detachRefs = refs.map(ref => attachRef(ref, element));

        return () => detachRefs.forEach(detachRef => detachRef());
    };
}
