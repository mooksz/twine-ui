import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => {
    cleanup();
});

/*
 * next/font loaders only work under Next's compiler, which swaps each call for
 * the font it downloaded. In tests a font is just its CSS variable's class.
 */
vi.mock('next/font/google', () => {
    function loadFont(options: { variable: string }) {
        return { className: options.variable, variable: options.variable, style: {} };
    }

    return { Inter: loadFont };
});
