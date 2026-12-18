// Generated from is-dev.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { isDev } from './is-dev';

describe('isDev', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('is true in development', () => {
        jest.replaceProperty(process, 'env', { ...process.env, NODE_ENV: 'development' });

        const result = isDev();

        expect(result).toBe(true);
    });

    it('is false in production', () => {
        jest.replaceProperty(process, 'env', { ...process.env, NODE_ENV: 'production' });

        const result = isDev();

        expect(result).toBe(false);
    });
});
