import { useEffect, useRef } from 'react';

// The events a native disabled button blocks; pointerdown and touchstart still reach its parents.
const PRESS_EVENT_NAMES = ['mousedown', 'click'] as const;

/**
 * For the element around a button, so a click on the disabled button doesn't reach a clickable parent, like a card.
 *
 * A native disabled button blocks that click, but with an element around it the click can land on that element instead.
 * This stops a press on the element itself. A press on its children, like the enabled button, still goes through.
 */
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
