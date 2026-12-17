import BaseJSDOMEnvironment from '@jest/environment-jsdom-abstract';
import type { EnvironmentContext, JestEnvironmentConfig } from '@jest/environment';
import * as jsdom from 'jsdom';

/**
 * Jest's jsdom environment on the project's own jsdom (30). The stock
 * `jest-environment-jsdom` still bundles jsdom 26, which has no `PointerEvent`
 * (Base UI 1.7+ clicks a Checkbox's or Radio's input with one) and gives an
 * inline element no `display`, which adds stray spaces to accessible names.
 * Delete this file and set `testEnvironment: 'jsdom'` once it ships a jsdom with both.
 */
export default class JSDOMEnvironment extends BaseJSDOMEnvironment {
    constructor(config: JestEnvironmentConfig, context: EnvironmentContext) {
        super(config, context, jsdom);
    }
}
