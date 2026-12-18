import { afterEach, describe, expect, it, vi } from 'vitest';
import { isProd } from './is-prod';

describe('isProd', () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('is true in production', () => {
        vi.stubEnv('NODE_ENV', 'production');

        const result = isProd();

        expect(result).toBe(true);
    });

    it('is false in development', () => {
        vi.stubEnv('NODE_ENV', 'development');

        const result = isProd();

        expect(result).toBe(false);
    });
});
