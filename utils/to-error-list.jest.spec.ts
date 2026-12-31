// Generated from to-error-list.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { toErrorList } from './to-error-list';

describe('toErrorList', () => {
    it('puts a text in a list', () => {
        expect(toErrorList('Enter your name.')).toEqual(['Enter your name.']);
    });

    it('keeps a list', () => {
        expect(toErrorList(['Enter your name.', 'Use letters only.'])).toEqual([
            'Enter your name.',
            'Use letters only.',
        ]);
    });

    it('keeps an empty text, which is an error without a message', () => {
        expect(toErrorList('')).toEqual(['']);
    });

    it('gives an empty list for null', () => {
        expect(toErrorList(null)).toEqual([]);
    });

    it('gives an empty list for undefined', () => {
        expect(toErrorList(undefined)).toEqual([]);
    });
});
