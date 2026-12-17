import BaseJSDOMEnvironment from '@jest/environment-jsdom-abstract';
import type { EnvironmentContext, JestEnvironmentConfig } from '@jest/environment';
import * as jsdom from 'jsdom';

/**
 * Jest's jsdom environment on the project's own jsdom, the one Vitest runs
 * on, so both runners see the same DOM (`jest-environment-jsdom` bundles an
 * older jsdom without `PointerEvent` or `requestSubmit`).
 */
export default class JSDOMEnvironment extends BaseJSDOMEnvironment {
    constructor(config: JestEnvironmentConfig, context: EnvironmentContext) {
        super(config, context, jsdom);
    }
}
