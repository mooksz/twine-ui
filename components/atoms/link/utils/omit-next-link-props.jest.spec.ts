// Generated from omit-next-link-props.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { omitNextLinkProps } from './omit-next-link-props';

describe('omitNextLinkProps', () => {
    it.each([
        { name: 'as', value: '/about' },
        { name: 'replace', value: true },
        { name: 'scroll', value: false },
        { name: 'shallow', value: true },
        { name: 'passHref', value: true },
        { name: 'prefetch', value: 'auto' },
        { name: 'locale', value: 'en' },
        { name: 'legacyBehavior', value: true },
        { name: 'onNavigate', value: () => {} },
        { name: 'transitionTypes', value: ['slide'] },
    ])('leaves out $name', ({ name, value }) => {
        expect(omitNextLinkProps({ [name]: value, id: 'contact' })).toEqual({ id: 'contact' });
    });

    it('keeps the props a plain link knows', () => {
        const props = { id: 'contact', title: 'Contact', 'data-section': 'footer', onMouseEnter: jest.fn() };

        expect(omitNextLinkProps(props)).toEqual(props);
    });

    it('does not change the props it gets', () => {
        const props = { id: 'contact', replace: true };

        omitNextLinkProps(props);

        expect(props).toEqual({ id: 'contact', replace: true });
    });
});
