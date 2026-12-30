import { usePathname } from 'next/navigation';
import { type RefObject, useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react';
import { useContextOrDie } from '@/hooks/use-context-or-die/use-context-or-die';
import { useScrollLock } from '@/hooks/use-scroll-lock/use-scroll-lock';
import { LayoutContext } from '@/providers/layout-provider/layout-context';

type UseMobileNavigationOptions = {
    controlledOpen?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** The element it sits in, e.g. the Header: a click or focus inside it doesn't close the navigation. */
    containerRef?: RefObject<HTMLElement | null>;
};

/**
 * All behaviour of MobileNavigation: keeps whether it's open, closes it when the user leaves it, and blocks the page
 * behind it while it's open. Put `triggerRef` on the button that opens it and `navigationRef` on its `<nav>`.
 */
export function useMobileNavigation(options: UseMobileNavigationOptions) {
    const { controlledOpen, defaultOpen = false, onOpenChange, containerRef } = options;
    const pathname = usePathname();
    const { setMobileNavigationOpen } = useContextOrDie(LayoutContext);
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const isOpen = controlledOpen ?? internalOpen;
    const previousPathnameRef = useRef(pathname);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const navigationRef = useRef<HTMLElement>(null);

    function setOpen(nextOpen: boolean) {
        setInternalOpen(nextOpen);
        onOpenChange?.(nextOpen);
    }

    const close = useEffectEvent(() => {
        if (isOpen) setOpen(false);
    });

    // Closes the navigation when the user goes to another page.
    useLayoutEffect(() => {
        if (pathname === previousPathnameRef.current) return;

        previousPathnameRef.current = pathname;
        close();
    }, [pathname]);

    // While open: closes on a click or focus outside it, on Escape, and on a resize that hides its trigger.
    useEffect(() => {
        if (!isOpen) return;

        function isInside(target: EventTarget | null) {
            return (
                target instanceof Node &&
                [triggerRef, navigationRef, containerRef].some(ref => ref?.current?.contains(target))
            );
        }

        function onPointerDownOrFocusInDocument(event: PointerEvent | FocusEvent) {
            if (isInside(event.target)) return;

            close();
        }

        function onKeyDownDocument(event: KeyboardEvent) {
            if (event.key !== 'Escape') return;

            close();
            triggerRef.current?.focus();
        }

        function onResizeWindow() {
            // checkVisibility is false for an element hidden with display: none, visibility: hidden or opacity: 0.
            const isHidden =
                triggerRef.current?.checkVisibility({ visibilityProperty: true, opacityProperty: true }) === false;

            if (isHidden) close();
        }

        document.addEventListener('pointerdown', onPointerDownOrFocusInDocument);
        document.addEventListener('focusin', onPointerDownOrFocusInDocument);
        document.addEventListener('keydown', onKeyDownDocument);
        window.addEventListener('resize', onResizeWindow);

        return () => {
            document.removeEventListener('pointerdown', onPointerDownOrFocusInDocument);
            document.removeEventListener('focusin', onPointerDownOrFocusInDocument);
            document.removeEventListener('keydown', onKeyDownDocument);
            window.removeEventListener('resize', onResizeWindow);
        };
    }, [isOpen, containerRef]);

    // While open: makes Main and Footer inert through the LayoutProvider, so they can't be clicked or focused.
    useEffect(() => {
        if (!isOpen) return;

        setMobileNavigationOpen(true);

        return () => setMobileNavigationOpen(false);
    }, [isOpen, setMobileNavigationOpen]);

    // While open: stops the page from scrolling.
    useScrollLock(isOpen);

    return { isOpen, setOpen, triggerRef, navigationRef };
}
