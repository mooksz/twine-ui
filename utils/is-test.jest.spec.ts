// Generated from is-test.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { isTest } from './is-test';

describe('isTest', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('is true in test', () => {
        jest.replaceProperty(process, 'env', { ...process.env, NODE_ENV: 'test' });

        const result = isTest();

        expect(result).toBe(true);
    });

    it('is false in production', () => {
        jest.replaceProperty(process, 'env', { ...process.env, NODE_ENV: 'production' });

        const result = isTest();

        expect(result).toBe(false);
    });
});
