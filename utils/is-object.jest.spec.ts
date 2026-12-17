// Generated from is-object.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { describe, expect, it } from '@jest/globals';
import { isObject } from './is-object';

describe('isObject', () => {
    it('is true for an object', () => {
        expect(isObject({ name: 'value' })).toBe(true);
    });

    it('is true for an empty object', () => {
        expect(isObject({})).toBe(true);
    });

    it('is false for null', () => {
        expect(isObject(null)).toBe(false);
    });

    it('is false for an array', () => {
        expect(isObject(['value'])).toBe(false);
    });

    it('is false for a primitive', () => {
        expect(isObject('value')).toBe(false);
    });

    it('is false for undefined', () => {
        expect(isObject(undefined)).toBe(false);
    });
});
