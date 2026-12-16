import { usePathname } from 'next/navigation';
import { type RefObject, useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react';
import { useScrollLock } from '@/hooks/use-scroll-lock/use-scroll-lock';

type UseMobileNavigationOptions = {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** The element it sits in, e.g. the Header: a click or focus inside it doesn't close the navigation. */
    containerRef?: RefObject<HTMLElement | null>;
};

export function useMobileNavigation(options: UseMobileNavigationOptions) {
    const { open: controlledOpen, defaultOpen = false, onOpenChange, containerRef } = options;
    const pathname = usePathname();
    const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
    const open = controlledOpen ?? uncontrolledOpen;
    const previousPathnameRef = useRef(pathname);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const navigationRef = useRef<HTMLElement>(null);

    function setOpen(nextOpen: boolean) {
        setUncontrolledOpen(nextOpen);
        onOpenChange?.(nextOpen);
    }

    const close = useEffectEvent(() => {
        if (open) setOpen(false);
    });

    const reportMounted = useEffectEvent((mounted: boolean) => {
        if (open) onOpenChange?.(mounted);
    });

    useEffect(() => {
        reportMounted(true);

        return () => reportMounted(false);
    }, []);

    useLayoutEffect(() => {
        if (pathname === previousPathnameRef.current) return;

        previousPathnameRef.current = pathname;
        close();
    }, [pathname]);

    useEffect(() => {
        if (!open) return;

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

        document.addEventListener('pointerdown', onPointerDownOrFocusInDocument);
        document.addEventListener('focusin', onPointerDownOrFocusInDocument);
        document.addEventListener('keydown', onKeyDownDocument);

        return () => {
            document.removeEventListener('pointerdown', onPointerDownOrFocusInDocument);
            document.removeEventListener('focusin', onPointerDownOrFocusInDocument);
            document.removeEventListener('keydown', onKeyDownDocument);
        };
    }, [open, containerRef]);

    useScrollLock(open);

    return { open, setOpen, triggerRef, navigationRef };
}
