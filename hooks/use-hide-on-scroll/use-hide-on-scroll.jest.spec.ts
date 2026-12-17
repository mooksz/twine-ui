// Generated from use-hide-on-scroll.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from '@jest/globals';
import { useHideOnScroll } from './use-hide-on-scroll';

const ELEMENT_HEIGHT = 80;

function createElementRef() {
    const element = document.createElement('header');
    Object.defineProperty(element, 'offsetHeight', { value: ELEMENT_HEIGHT, configurable: true });

    return { current: element };
}

function scrollPageTo(scrollY: number) {
    Object.defineProperty(window, 'scrollY', { value: scrollY, configurable: true });
    act(() => {
        window.dispatchEvent(new Event('scroll'));
    });
}

describe('useHideOnScroll', () => {
    beforeEach(() => {
        Object.defineProperty(document.documentElement, 'scrollHeight', { value: 2000, configurable: true });
        Object.defineProperty(window, 'innerHeight', { value: 800, configurable: true });
    });

    afterEach(() => {
        Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
    });

    it('is visible at first', () => {
        const { result } = renderHook(() => useHideOnScroll({ elementRef: createElementRef(), paused: false }));

        expect(result.current.hidden).toBe(false);
    });

    it('hides on a scroll down past the element', () => {
        const elementRef = createElementRef();
        const { result } = renderHook(() => useHideOnScroll({ elementRef, paused: false }));

        scrollPageTo(400);

        expect(result.current.hidden).toBe(true);
    });

    it('stays visible on a scroll down within the element', () => {
        const elementRef = createElementRef();
        const { result } = renderHook(() => useHideOnScroll({ elementRef, paused: false }));

        scrollPageTo(ELEMENT_HEIGHT);

        expect(result.current.hidden).toBe(false);
    });

    it('stays hidden on a scroll up shorter than the default showOffset of 10', () => {
        const elementRef = createElementRef();
        const { result } = renderHook(() => useHideOnScroll({ elementRef, paused: false }));

        scrollPageTo(400);
        scrollPageTo(391);

        expect(result.current.hidden).toBe(true);
    });

    it('shows on a scroll up of the default showOffset of 10', () => {
        const elementRef = createElementRef();
        const { result } = renderHook(() => useHideOnScroll({ elementRef, paused: false }));

        scrollPageTo(400);
        scrollPageTo(390);

        expect(result.current.hidden).toBe(false);
    });

    it('stays hidden on a scroll up shorter than its showOffset', () => {
        const elementRef = createElementRef();
        const { result } = renderHook(() => useHideOnScroll({ elementRef, paused: false, showOffset: 32 }));

        scrollPageTo(400);
        scrollPageTo(369);

        expect(result.current.hidden).toBe(true);
    });

    it('shows on a scroll up of its showOffset', () => {
        const elementRef = createElementRef();
        const { result } = renderHook(() => useHideOnScroll({ elementRef, paused: false, showOffset: 32 }));

        scrollPageTo(400);
        scrollPageTo(368);

        expect(result.current.hidden).toBe(false);
    });

    it('measures the scroll up from where the scroll down stopped', () => {
        const elementRef = createElementRef();
        const { result } = renderHook(() => useHideOnScroll({ elementRef, paused: false, showOffset: 32 }));

        scrollPageTo(400);
        scrollPageTo(380);
        scrollPageTo(368);

        expect(result.current.hidden).toBe(false);
    });

    it('shows on a scroll up back within the element', () => {
        const elementRef = createElementRef();
        const { result } = renderHook(() => useHideOnScroll({ elementRef, paused: false, showOffset: 1000 }));

        scrollPageTo(400);
        scrollPageTo(ELEMENT_HEIGHT);

        expect(result.current.hidden).toBe(false);
    });

    it('stays hidden when the page bounces back up from past its bottom', () => {
        const elementRef = createElementRef();
        const { result } = renderHook(() => useHideOnScroll({ elementRef, paused: false }));

        scrollPageTo(1200);
        scrollPageTo(1250);
        scrollPageTo(1200);

        expect(result.current.hidden).toBe(true);
    });

    it('stays visible on a scroll down while paused', () => {
        const elementRef = createElementRef();
        const { result } = renderHook(() => useHideOnScroll({ elementRef, paused: true }));

        scrollPageTo(400);

        expect(result.current.hidden).toBe(false);
    });

    it('shows once paused while hidden', () => {
        const elementRef = createElementRef();
        const { result, rerender } = renderHook(({ paused }) => useHideOnScroll({ elementRef, paused }), {
            initialProps: { paused: false },
        });

        scrollPageTo(400);
        rerender({ paused: true });

        expect(result.current.hidden).toBe(false);
    });

    it('stays visible once unpaused', () => {
        const elementRef = createElementRef();
        const { result, rerender } = renderHook(({ paused }) => useHideOnScroll({ elementRef, paused }), {
            initialProps: { paused: false },
        });

        scrollPageTo(400);
        rerender({ paused: true });
        rerender({ paused: false });

        expect(result.current.hidden).toBe(false);
    });

    it('hides on a scroll down once unpaused', () => {
        const elementRef = createElementRef();
        const { result, rerender } = renderHook(({ paused }) => useHideOnScroll({ elementRef, paused }), {
            initialProps: { paused: true },
        });

        scrollPageTo(400);
        rerender({ paused: false });
        scrollPageTo(500);

        expect(result.current.hidden).toBe(true);
    });

    it('uses a showOffset that changes after the first render', () => {
        const elementRef = createElementRef();
        const { result, rerender } = renderHook(
            ({ showOffset }) => useHideOnScroll({ elementRef, paused: false, showOffset }),
            { initialProps: { showOffset: 1000 } },
        );

        rerender({ showOffset: 10 });
        scrollPageTo(400);
        scrollPageTo(390);

        expect(result.current.hidden).toBe(false);
    });

    it('hides on a scroll down without an element', () => {
        const elementRef = { current: null };
        const { result } = renderHook(() => useHideOnScroll({ elementRef, paused: false }));

        scrollPageTo(1);

        expect(result.current.hidden).toBe(true);
    });
});
