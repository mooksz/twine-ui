import '@testing-library/jest-dom/jest-globals';
import { afterEach, expect } from '@jest/globals';
import type { jest as JestObject } from '@jest/globals';
import { cleanup } from '@testing-library/react';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- the type Vitest gives a mock without an implementation
type AnyFunction = (...args: any[]) => any;

/**
 * Jest types a mock without an implementation as returning `unknown`, Vitest
 * as returning `any`: this `fn` types it like Vitest, so a spec's copy
 * type-checks as its original does.
 */
type VitestTypedJest = Omit<typeof JestObject, 'fn'> & {
    fn<T extends AnyFunction = AnyFunction>(implementation?: T): JestObject.Mock<T>;
};

declare global {
    /**
     * The specs use Jest's global `jest`, not the one from `@jest/globals`:
     * next/jest's compiler only hoists a `jest.mock` above the imports when
     * it's called on the global.
     */
    const jest: VitestTypedJest;
}

afterEach(() => {
    cleanup();
});

/*
 * next/font loaders only work under Next's compiler, which swaps each call for
 * the font it downloaded. In tests a font is just its CSS variable's class.
 */
jest.mock('next/font/google', () => {
    function loadFont(options: { variable: string }) {
        return { className: options.variable, variable: options.variable, style: {} };
    }

    return { Inter: loadFont };
});

type MockFunction = { mock: { calls: unknown[][] } };

/*
 * Vitest's `toHaveBeenCalledOnce` and `toHaveBeenCalledExactlyOnceWith`,
 * which Jest doesn't have: the specs use them, so their Jest copies stay the same.
 */
expect.extend({
    toHaveBeenCalledOnce(received: MockFunction) {
        const { calls } = received.mock;
        const pass = calls.length === 1;

        return {
            pass,
            message: () =>
                `expected the mock ${pass ? 'not ' : ''}to be called once, but it was called ${calls.length} time(s)`,
        };
    },
    toHaveBeenCalledExactlyOnceWith(received: MockFunction, ...expected: unknown[]) {
        const { calls } = received.mock;
        const pass = calls.length === 1 && this.equals(calls[0], expected);

        return {
            pass,
            message: () =>
                `expected the mock ${pass ? 'not ' : ''}to be called exactly once with ${this.utils.printExpected(expected)}, ` +
                `but it was called ${calls.length} time(s) with ${this.utils.printReceived(calls)}`,
        };
    },
});

declare module '@jest/expect' {
    // Declaration merging: adds the matchers to Jest's own `Matchers`.
    // eslint-disable-next-line @typescript-eslint/consistent-type-definitions
    interface Matchers<R extends void | Promise<void>> {
        toHaveBeenCalledOnce(): R;
        toHaveBeenCalledExactlyOnceWith(...expected: unknown[]): R;
    }
}
