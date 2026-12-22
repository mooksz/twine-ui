// Generated from to-attribute-selector.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { toAttributeSelector } from './to-attribute-selector';

describe('toAttributeSelector', () => {
    it('selects an attribute by its value', () => {
        expect(toAttributeSelector({ attribute: 'data-width', value: '30%' })).toBe('[data-width="30%"]');
    });

    it.each(['a "quoted" value', 'a \\ backslash', 'two\nlines'])('matches an element with the value %j', value => {
        const element = document.createElement('div');
        element.setAttribute('data-value', value);

        expect(element.matches(toAttributeSelector({ attribute: 'data-value', value }))).toBe(true);
    });
});
