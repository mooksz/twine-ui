// Generated from is-prod.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { isProd } from './is-prod';

describe('isProd', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('is true in production', () => {
        jest.replaceProperty(process, 'env', { ...process.env, NODE_ENV: 'production' });

        const result = isProd();

        expect(result).toBe(true);
    });

    it('is false in development', () => {
        jest.replaceProperty(process, 'env', { ...process.env, NODE_ENV: 'development' });

        const result = isProd();

        expect(result).toBe(false);
    });
});
