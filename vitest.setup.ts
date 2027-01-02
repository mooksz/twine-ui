import '@testing-library/jest-dom/vitest';
import { afterEach, expect, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import type { AxeMatchers } from 'vitest-axe';
import * as axeMatchers from 'vitest-axe/matchers';

declare module 'vitest' {
    // eslint-disable-next-line @typescript-eslint/consistent-type-definitions, @typescript-eslint/no-empty-object-type -- An interface can add to Vitest's own.
    interface Matchers extends AxeMatchers {}
}

expect.extend(axeMatchers);

afterEach(() => {
    cleanup();
});

type FontOptions = { variable: string };

/*
 * next/font loaders only work under Next's compiler, which swaps each call for
 * the font it downloaded. In tests a font is just its CSS variable's class.
 */
vi.mock('next/font/google', () => {
    function loadFont(options: FontOptions) {
        return { className: options.variable, variable: options.variable, style: {} };
    }

    return { Inter: loadFont };
});
