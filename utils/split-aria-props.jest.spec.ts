// Generated from split-aria-props.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { describe, expect, it } from '@jest/globals';
import { splitAriaProps } from './split-aria-props';

describe('splitAriaProps', () => {
    it('splits the aria props from the other props', () => {
        const props = { id: 'quantity', 'aria-label': 'Quantity', 'aria-invalid': true, min: 1 };

        const { ariaProps, otherProps } = splitAriaProps(props);

        expect(ariaProps).toEqual({ 'aria-label': 'Quantity', 'aria-invalid': true });
        expect(otherProps).toEqual({ id: 'quantity', min: 1 });
    });
});
