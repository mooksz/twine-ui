// Generated from dictionary.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { describe, expect, it } from '@jest/globals';
import { createDictionary } from './dictionary';

// Its own messages, so the spec doesn't change with the site's copy.
const dictionary = createDictionary({
    greeting: 'Hello',
    form: {
        tooShort: 'Use at least {minLength} characters.',
        between: 'Use {min} to {max} characters, {min} at least.',
    },
});

describe('dictionary', () => {
    it("returns the key's message", () => {
        expect(dictionary('greeting')).toBe('Hello');
    });

    it('reads a nested message by its dot-notation key', () => {
        expect(dictionary('form.tooShort', { minLength: 10 })).toBe('Use at least 10 characters.');
    });

    it('fills in every placeholder, each time it appears', () => {
        expect(dictionary('form.between', { min: 2, max: 8 })).toBe('Use 2 to 8 characters, 2 at least.');
    });

    it('rejects a key without a message, and a message without its values', () => {
        // @ts-expect-error: no such key
        expect(() => dictionary('form.tooLong')).toThrow('No message for form.tooLong');

        // @ts-expect-error: a namespace isn't a message
        expect(() => dictionary('form')).toThrow('No message for form');

        // @ts-expect-error: tooShort needs minLength
        expect(dictionary('form.tooShort')).toBe('Use at least {minLength} characters.');
    });
});
