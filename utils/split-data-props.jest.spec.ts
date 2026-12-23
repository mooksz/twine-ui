// Generated from split-data-props.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { splitDataProps } from './split-data-props';

describe('splitDataProps', () => {
    it('splits the data props from the other props', () => {
        const props = { id: 'quantity', 'data-track': 'quantity', 'data-active': true, min: 1 };

        const { dataProps, otherProps } = splitDataProps(props);

        expect(dataProps).toEqual({ 'data-track': 'quantity', 'data-active': true });
        expect(otherProps).toEqual({ id: 'quantity', min: 1 });
    });
});
