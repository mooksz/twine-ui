import { useEffect, useRef } from 'react';

// The events a native disabled button blocks; pointerdown and touchstart still reach its parents.
const PRESS_EVENT_NAMES = ['mousedown', 'click'] as const;

// Stops a press on the element itself, not on its children, before it reaches a parent's listener.
export function useStopOwnPress<TElement extends HTMLElement>() {
    const ref = useRef<TElement>(null);

    useEffect(() => {
        const element = ref.current;

        if (!element) return;

        function onPressElement(event: Event) {
            // currentTarget is the element this listener is on; target is the one that was pressed.
            if (event.target === event.currentTarget) event.stopPropagation();
        }

        PRESS_EVENT_NAMES.forEach(eventName => element.addEventListener(eventName, onPressElement));

        return () => {
            PRESS_EVENT_NAMES.forEach(eventName => element.removeEventListener(eventName, onPressElement));
        };
    }, []);

    return ref;
}
