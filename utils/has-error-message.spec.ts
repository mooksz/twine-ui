import { describe, expect, it } from 'vitest';
import { hasErrorMessage } from './has-error-message';

describe('hasErrorMessage', () => {
    it.each([
        { title: 'a message', error: 'Choose a date.' },
        { title: 'a list with a message', error: ['Choose a date.'] },
        { title: 'a list with a message and an empty one', error: ['', 'Choose a date.'] },
    ])('is true for $title', ({ error }) => {
        const hasMessage = hasErrorMessage(error);

        expect(hasMessage).toBe(true);
    });

    it.each([
        { title: 'undefined', error: undefined },
        { title: 'an empty message', error: '' },
        { title: 'an empty list', error: [] },
        { title: 'a list with only an empty message', error: [''] },
    ])('is false for $title', ({ error }) => {
        const hasMessage = hasErrorMessage(error);

        expect(hasMessage).toBe(false);
    });
});
