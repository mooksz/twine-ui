// Generated from split-aria-and-data-props.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { splitAriaAndDataProps } from './split-aria-and-data-props';

describe('splitAriaAndDataProps', () => {
    it('splits the aria and data props from the other props', () => {
        const props = { id: 'quantity', 'aria-label': 'Quantity', 'data-track': 'quantity', min: 1 };

        const { ariaAndDataProps, otherProps } = splitAriaAndDataProps(props);

        expect(ariaAndDataProps).toEqual({ 'aria-label': 'Quantity', 'data-track': 'quantity' });
        expect(otherProps).toEqual({ id: 'quantity', min: 1 });
    });
});
