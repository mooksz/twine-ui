// Generated from split-aria-and-data-props.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { splitAriaAndDataProps } from './split-aria-and-data-props';

describe('splitAriaAndDataProps', () => {
    it('splits props into the aria props, the data props and the other props', () => {
        const props = { id: 'quantity', 'aria-label': 'Quantity', 'data-track': 'quantity', min: 1 };

        const { ariaProps, dataProps, otherProps } = splitAriaAndDataProps(props);

        expect(ariaProps).toEqual({ 'aria-label': 'Quantity' });
        expect(dataProps).toEqual({ 'data-track': 'quantity' });
        expect(otherProps).toEqual({ id: 'quantity', min: 1 });
    });
});
