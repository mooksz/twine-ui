// Generated from use-merge-refs.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { createRef, type Ref } from 'react';
import { useMergeRefs } from './use-merge-refs';

type BoxProps = {
    firstRef?: Ref<HTMLDivElement>;
    secondRef?: Ref<HTMLDivElement>;
};

function Box(props: Readonly<BoxProps>) {
    const { firstRef, secondRef } = props;
    const mergedRef = useMergeRefs(firstRef, secondRef);

    return <div ref={mergedRef} role="group" />;
}

describe('useMergeRefs', () => {
    it('points both ref objects at the element', () => {
        const firstRef = createRef<HTMLDivElement>();
        const secondRef = createRef<HTMLDivElement>();
        render(<Box firstRef={firstRef} secondRef={secondRef} />);

        const box = screen.getByRole('group');

        expect(firstRef.current).toBe(box);
        expect(secondRef.current).toBe(box);
    });

    it('calls a callback ref with the element', () => {
        const callbackRef = jest.fn();
        render(<Box firstRef={createRef<HTMLDivElement>()} secondRef={callbackRef} />);

        const box = screen.getByRole('group');

        expect(callbackRef).toHaveBeenCalledTimes(1);
        expect(callbackRef).toHaveBeenCalledWith(box);
    });

    it.each([undefined, null])('skips a ref that is %s', emptyRef => {
        const ref = createRef<HTMLDivElement>();
        render(<Box firstRef={ref} secondRef={emptyRef} />);

        const box = screen.getByRole('group');

        expect(ref.current).toBe(box);
    });

    it("doesn't attach its refs again when it renders again", () => {
        const firstRef = jest.fn();
        const secondRef = jest.fn();
        const { rerender } = render(<Box firstRef={firstRef} secondRef={secondRef} />);

        rerender(<Box firstRef={firstRef} secondRef={secondRef} />);

        expect(firstRef).toHaveBeenCalledTimes(1);
        expect(secondRef).toHaveBeenCalledTimes(1);
    });

    it('moves to a new ref when it gets one', () => {
        const previousRef = createRef<HTMLDivElement>();
        const nextRef = createRef<HTMLDivElement>();
        const { rerender } = render(<Box firstRef={previousRef} />);

        rerender(<Box firstRef={nextRef} />);

        const box = screen.getByRole('group');

        expect(previousRef.current).toBeNull();
        expect(nextRef.current).toBe(box);
    });

    it('empties a ref object and calls a callback ref with null on unmount', () => {
        const ref = createRef<HTMLDivElement>();
        const callbackRef = jest.fn();
        const { unmount } = render(<Box firstRef={ref} secondRef={callbackRef} />);

        unmount();

        expect(ref.current).toBeNull();
        expect(callbackRef).toHaveBeenCalledTimes(2);
        expect(callbackRef).toHaveBeenLastCalledWith(null);
    });

    it('calls the cleanup function of a callback ref on unmount, and gives the other ref null', () => {
        const cleanup = jest.fn();
        const callbackRefWithCleanup = jest.fn(() => cleanup);
        const callbackRef = jest.fn();
        const { unmount } = render(<Box firstRef={callbackRefWithCleanup} secondRef={callbackRef} />);

        expect(cleanup).not.toHaveBeenCalled();

        unmount();

        expect(cleanup).toHaveBeenCalledTimes(1);
        expect(callbackRefWithCleanup).toHaveBeenCalledTimes(1);
        expect(callbackRef).toHaveBeenLastCalledWith(null);
    });
});
