// Generated from get-host-without-www.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { describe, expect, it } from '@jest/globals';
import { getHostWithoutWww } from './get-host-without-www';

describe('getHostWithoutWww', () => {
    it('drops a leading www', () => {
        expect(getHostWithoutWww(new URL('https://www.example.com/contact'))).toBe('example.com');
    });

    it('leaves other subdomains alone', () => {
        expect(getHostWithoutWww(new URL('https://test.example.com'))).toBe('test.example.com');
    });

    it('keeps the port', () => {
        expect(getHostWithoutWww(new URL('http://localhost:3000'))).toBe('localhost:3000');
    });
});
