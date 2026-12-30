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

export function useMobileNavigation(options: UseMobileNavigationOptions) {
    const { controlledOpen, defaultOpen = false, onOpenChange, containerRef } = options;
    const pathname = usePathname();
    const { setMobileNavigationOpen } = useContextOrDie(LayoutContext);
    const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
    const isOpen = controlledOpen ?? uncontrolledOpen;
    const previousPathnameRef = useRef(pathname);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const navigationRef = useRef<HTMLElement>(null);

    function setOpen(nextOpen: boolean) {
        setUncontrolledOpen(nextOpen);
        onOpenChange?.(nextOpen);
    }

    const close = useEffectEvent(() => {
        if (isOpen) setOpen(false);
    });

    useLayoutEffect(() => {
        if (pathname === previousPathnameRef.current) return;

        previousPathnameRef.current = pathname;
        close();
    }, [pathname]);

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
            // An element hidden with display: none, here by the parent's media query, has no client rects.
            const isHidden = triggerRef.current?.getClientRects().length === 0;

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

    // From isOpen itself, not from onOpenChange: a parent that controls open can change it, or not follow a click.
    useEffect(() => {
        if (!isOpen) return;

        setMobileNavigationOpen(true);

        return () => setMobileNavigationOpen(false);
    }, [isOpen, setMobileNavigationOpen]);

    useScrollLock(isOpen);

    return { isOpen, setOpen, triggerRef, navigationRef };
}
