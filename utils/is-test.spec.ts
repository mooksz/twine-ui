import { afterEach, describe, expect, it, vi } from 'vitest';
import { isTest } from './is-test';

describe('isTest', () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('is true in test', () => {
        vi.stubEnv('NODE_ENV', 'test');

        const result = isTest();

        expect(result).toBe(true);
    });

    it('is false in production', () => {
        vi.stubEnv('NODE_ENV', 'production');

        const result = isTest();

        expect(result).toBe(false);
    });
});
