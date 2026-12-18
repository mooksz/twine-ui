import { afterEach, describe, expect, it, vi } from 'vitest';
import { isDev } from './is-dev';

describe('isDev', () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('is true in development', () => {
        vi.stubEnv('NODE_ENV', 'development');

        const result = isDev();

        expect(result).toBe(true);
    });

    it('is false in production', () => {
        vi.stubEnv('NODE_ENV', 'production');

        const result = isDev();

        expect(result).toBe(false);
    });
});
