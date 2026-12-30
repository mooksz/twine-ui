// Generated from use-mobile-navigation.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { act, renderHook } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LayoutProvider } from '@/providers/layout-provider/LayoutProvider';
import { useMobileNavigation } from './use-mobile-navigation';

const navigation = { pathname: '/' };

jest.mock('next/navigation', () => ({ __esModule: true, usePathname: () => navigation.pathname }));

function appendElement(tagName: string) {
    const element = document.createElement(tagName);
    element.tabIndex = 0;
    document.body.append(element);

    return element;
}

type Options = Parameters<typeof useMobileNavigation>[0];

function renderMobileNavigation(options: Options = {}) {
    return renderHook(() => useMobileNavigation(options), { wrapper: LayoutProvider });
}

function renderOpenMobileNavigation(options: Options = {}) {
    const hook = renderMobileNavigation({ defaultOpen: true, ...options });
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
        const { result } = renderMobileNavigation();

        expect(result.current.isOpen).toBe(false);
    });

    it('is open with defaultOpen', () => {
        const { result } = renderMobileNavigation({ defaultOpen: true });

        expect(result.current.isOpen).toBe(true);
    });

    it('opens through setOpen', () => {
        const { result } = renderMobileNavigation();

        act(() => result.current.setOpen(true));

        expect(result.current.isOpen).toBe(true);
    });

    it('reports setOpen to onOpenChange', () => {
        const onOpenChange = jest.fn();
        const { result } = renderMobileNavigation({ onOpenChange });

        act(() => result.current.setOpen(true));

        expect(onOpenChange).toHaveBeenCalledTimes(1);
        expect(onOpenChange).toHaveBeenCalledWith(true);
    });

    it('follows controlledOpen over setOpen', () => {
        const { result } = renderMobileNavigation({ controlledOpen: false });

        act(() => result.current.setOpen(true));

        expect(result.current.isOpen).toBe(false);
    });

    it('locks the page scroll while open', () => {
        renderMobileNavigation({ defaultOpen: true });

        expect(document.documentElement).toHaveStyle({ overflow: 'hidden' });
    });

    it('closes on a pointer down outside it', async () => {
        const user = userEvent.setup();
        const { result } = renderOpenMobileNavigation();
        const outside = appendElement('div');

        await user.pointer({ keys: '[MouseLeft>]', target: outside });

        expect(result.current.isOpen).toBe(false);
    });

    it('stays open on a pointer down on its trigger', async () => {
        const user = userEvent.setup();
        const { result, trigger } = renderOpenMobileNavigation();

        await user.pointer({ keys: '[MouseLeft>]', target: trigger });

        expect(result.current.isOpen).toBe(true);
    });

    it('stays open on a pointer down inside its navigation', async () => {
        const user = userEvent.setup();
        const { result, navigationElement } = renderOpenMobileNavigation();

        await user.pointer({ keys: '[MouseLeft>]', target: navigationElement });

        expect(result.current.isOpen).toBe(true);
    });

    it('stays open on a pointer down inside its containerRef', async () => {
        const user = userEvent.setup();
        const container = appendElement('header');
        const { result } = renderOpenMobileNavigation({ containerRef: { current: container } });

        await user.pointer({ keys: '[MouseLeft>]', target: container });

        expect(result.current.isOpen).toBe(true);
    });

    it('closes when focus moves outside it', () => {
        const { result } = renderOpenMobileNavigation();
        const outside = appendElement('div');

        act(() => outside.focus());

        expect(result.current.isOpen).toBe(false);
    });

    it('stays open when focus moves inside its navigation', () => {
        const { result, navigationElement } = renderOpenMobileNavigation();

        act(() => navigationElement.focus());

        expect(result.current.isOpen).toBe(true);
    });

    it('stays open when focus moves inside its containerRef', () => {
        const container = appendElement('header');
        const { result } = renderOpenMobileNavigation({ containerRef: { current: container } });

        act(() => container.focus());

        expect(result.current.isOpen).toBe(true);
    });

    it('closes on Escape', async () => {
        const user = userEvent.setup();
        const { result } = renderOpenMobileNavigation();

        await user.keyboard('{Escape}');

        expect(result.current.isOpen).toBe(false);
    });

    it('moves focus to its trigger on Escape', async () => {
        const user = userEvent.setup();
        const { trigger } = renderOpenMobileNavigation();

        await user.keyboard('{Escape}');

        expect(trigger).toHaveFocus();
    });

    it('closes when the current page changes', () => {
        const { result, rerender } = renderMobileNavigation({ defaultOpen: true });

        navigation.pathname = '/other';
        rerender();

        expect(result.current.isOpen).toBe(false);
    });

    it('stays closed when the current page changes while closed', () => {
        const onOpenChange = jest.fn();
        const { rerender } = renderMobileNavigation({ onOpenChange });

        navigation.pathname = '/other';
        rerender();

        expect(onOpenChange).not.toHaveBeenCalled();
    });

    it('closes on a resize that hides its trigger', () => {
        const { result, trigger } = renderOpenMobileNavigation();
        jest.spyOn(trigger, 'getClientRects').mockReturnValue([] as unknown as DOMRectList);

        act(() => window.dispatchEvent(new Event('resize')));

        expect(result.current.isOpen).toBe(false);
    });

    it('stays open on a resize that keeps its trigger visible', () => {
        const { result, trigger } = renderOpenMobileNavigation();
        jest.spyOn(trigger, 'getClientRects').mockReturnValue([new DOMRect()] as unknown as DOMRectList);

        act(() => window.dispatchEvent(new Event('resize')));

        expect(result.current.isOpen).toBe(true);
    });

    it("doesn't report to onOpenChange when mounted or removed while open", () => {
        const onOpenChange = jest.fn();
        const { unmount } = renderMobileNavigation({ controlledOpen: true, onOpenChange });

        unmount();

        expect(onOpenChange).not.toHaveBeenCalled();
    });
});
