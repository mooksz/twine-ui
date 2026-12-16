import { type RefObject, useEffect, useRef, useState } from 'react';

type UseHideOnScrollOptions = {
    elementRef: RefObject<HTMLElement | null>;
    /** Keeps the element visible and ignores scrolling, e.g. while the mobile navigation hangs off it. */
    paused: boolean;
    showOffset?: number;
};

export function useHideOnScroll(options: UseHideOnScrollOptions) {
    const { elementRef, paused, showOffset = 10 } = options;
    const [hidden, setHidden] = useState(false);
    const previousScrollYRef = useRef(0);
    const scrollUpStartRef = useRef(0);

    useEffect(() => {
        if (paused) return;

        previousScrollYRef.current = window.scrollY;
        scrollUpStartRef.current = window.scrollY;

        function onScrollWindow() {
            const scrollY = Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight);
            const scrolledDown = scrollY > previousScrollYRef.current;
            const scrolledPastElement = scrollY > (elementRef.current?.offsetHeight ?? 0);
            previousScrollYRef.current = scrollY;

            if (scrolledDown) {
                scrollUpStartRef.current = scrollY;
                setHidden(scrolledPastElement);
                return;
            }

            if (!scrolledPastElement || scrollUpStartRef.current - scrollY >= showOffset) {
                setHidden(false);
            }
        }

        window.addEventListener('scroll', onScrollWindow, { passive: true });

        return () => {
            window.removeEventListener('scroll', onScrollWindow);
            setHidden(false);
        };
    }, [elementRef, paused, showOffset]);

    return { hidden: hidden && !paused };
}
