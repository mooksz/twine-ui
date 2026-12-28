// Generated from use-mobile-navigation.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { act, renderHook } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useMobileNavigation } from './use-mobile-navigation';

const navigation = { pathname: '/' };

jest.mock('next/navigation', () => ({ __esModule: true, usePathname: () => navigation.pathname }));

function appendElement(tagName: string) {
    const element = document.createElement(tagName);
    element.tabIndex = 0;
    document.body.append(element);

    return element;
}

function renderOpenMobileNavigation(options: Parameters<typeof useMobileNavigation>[0] = {}) {
    const hook = renderHook(() => useMobileNavigation({ defaultOpen: true, ...options }));
    const trigger = appendElement('button') as HTMLButtonElement;
    const navigationElement = appendElement('nav');
    hook.result.current.triggerRef.current = trigger;
    hook.result.current.navigationRef.current = navigationElement;

    return { ...hook, trigger, navigationElement };
}

describe('useMobileNavigation', () => {
    afterEach(() => {
        navigation.pathname = '/';
        document.body.replaceChildren();
        document.documentElement.style.overflow = '';
    });

    it('is closed by default', () => {
        const { result } = renderHook(() => useMobileNavigation({}));

        expect(result.current.open).toBe(false);
    });

    it('is open with defaultOpen', () => {
        const { result } = renderHook(() => useMobileNavigation({ defaultOpen: true }));

        expect(result.current.open).toBe(true);
    });

    it('opens through setOpen', () => {
        const { result } = renderHook(() => useMobileNavigation({}));

        act(() => result.current.setOpen(true));

        expect(result.current.open).toBe(true);
    });

    it('reports setOpen to onOpenChange', () => {
        const onOpenChange = jest.fn();
        const { result } = renderHook(() => useMobileNavigation({ onOpenChange }));

        act(() => result.current.setOpen(true));

        expect(onOpenChange).toHaveBeenCalledTimes(1);
        expect(onOpenChange).toHaveBeenCalledWith(true);
    });

    it('follows its open prop over setOpen', () => {
        const { result } = renderHook(() => useMobileNavigation({ open: false }));

        act(() => result.current.setOpen(true));

        expect(result.current.open).toBe(false);
    });

    it('locks the page scroll while open', () => {
        renderHook(() => useMobileNavigation({ defaultOpen: true }));

        expect(document.documentElement).toHaveStyle({ overflow: 'hidden' });
    });

    it('closes on a pointer down outside it', async () => {
        const user = userEvent.setup();
        const { result } = renderOpenMobileNavigation();
        const outside = appendElement('div');

        await user.pointer({ keys: '[MouseLeft>]', target: outside });

        expect(result.current.open).toBe(false);
    });

    it('stays open on a pointer down on its trigger', async () => {
        const user = userEvent.setup();
        const { result, trigger } = renderOpenMobileNavigation();

        await user.pointer({ keys: '[MouseLeft>]', target: trigger });

        expect(result.current.open).toBe(true);
    });

    it('stays open on a pointer down inside its navigation', async () => {
        const user = userEvent.setup();
        const { result, navigationElement } = renderOpenMobileNavigation();

        await user.pointer({ keys: '[MouseLeft>]', target: navigationElement });

        expect(result.current.open).toBe(true);
    });

    it('stays open on a pointer down inside its containerRef', async () => {
        const user = userEvent.setup();
        const container = appendElement('header');
        const { result } = renderOpenMobileNavigation({ containerRef: { current: container } });

        await user.pointer({ keys: '[MouseLeft>]', target: container });

        expect(result.current.open).toBe(true);
    });

    it('closes when focus moves outside it', () => {
        const { result } = renderOpenMobileNavigation();
        const outside = appendElement('div');

        act(() => outside.focus());

        expect(result.current.open).toBe(false);
    });

    it('stays open when focus moves inside its navigation', () => {
        const { result, navigationElement } = renderOpenMobileNavigation();

        act(() => navigationElement.focus());

        expect(result.current.open).toBe(true);
    });

    it('stays open when focus moves inside its containerRef', () => {
        const container = appendElement('header');
        const { result } = renderOpenMobileNavigation({ containerRef: { current: container } });

        act(() => container.focus());

        expect(result.current.open).toBe(true);
    });

    it('closes on Escape', async () => {
        const user = userEvent.setup();
        const { result } = renderOpenMobileNavigation();

        await user.keyboard('{Escape}');

        expect(result.current.open).toBe(false);
    });

    it('moves focus to its trigger on Escape', async () => {
        const user = userEvent.setup();
        const { trigger } = renderOpenMobileNavigation();

        await user.keyboard('{Escape}');

        expect(trigger).toHaveFocus();
    });

    it('closes when the current page changes', () => {
        const { result, rerender } = renderHook(() => useMobileNavigation({ defaultOpen: true }));

        navigation.pathname = '/other';
        rerender();

        expect(result.current.open).toBe(false);
    });

    it('stays closed when the current page changes while closed', () => {
        const onOpenChange = jest.fn();
        const { rerender } = renderHook(() => useMobileNavigation({ onOpenChange }));

        navigation.pathname = '/other';
        rerender();

        expect(onOpenChange).not.toHaveBeenCalled();
    });

    it('closes on a resize that hides its trigger', () => {
        const { result, trigger } = renderOpenMobileNavigation();
        jest.spyOn(trigger, 'getClientRects').mockReturnValue([] as unknown as DOMRectList);

        act(() => window.dispatchEvent(new Event('resize')));

        expect(result.current.open).toBe(false);
    });

    it('stays open on a resize that keeps its trigger visible', () => {
        const { result, trigger } = renderOpenMobileNavigation();
        jest.spyOn(trigger, 'getClientRects').mockReturnValue([new DOMRect()] as unknown as DOMRectList);

        act(() => window.dispatchEvent(new Event('resize')));

        expect(result.current.open).toBe(true);
    });

    it("doesn't report to onOpenChange when mounted or removed while open", () => {
        const onOpenChange = jest.fn();
        const { unmount } = renderHook(() => useMobileNavigation({ open: true, onOpenChange }));

        unmount();

        expect(onOpenChange).not.toHaveBeenCalled();
    });
});
