/** @jest-environment node */
// Generated from web-app.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { pathToFileURL } from 'node:url';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from '@jest/globals';
import { WEB_APP } from './web-app';

const themeCss = readFileSync(new URL('../styles/theme.css', pathToFileURL(__filename).href), 'utf8');
const variablesCss = readFileSync(new URL('../styles/variables.css', pathToFileURL(__filename).href), 'utf8');

/**
 * Follows a semantic token in theme.css (`--clr-background: var(--clr-…)`)
 * to the hex value of its primitive in variables.css.
 */
function resolveSemanticColor(name: string) {
    const primitive = new RegExp(`${name}:\\s*var\\((--[\\w-]+)\\);`).exec(themeCss)?.[1];
    const hex = new RegExp(`${primitive}:\\s*(#[0-9a-f]{6});`, 'i').exec(variablesCss)?.[1];

    return hex;
}

describe('WEB_APP colors', () => {
    it('make the browser UI match the page background token', () => {
        expect(WEB_APP.themeColor).toBe(resolveSemanticColor('--clr-background'));
    });
});
