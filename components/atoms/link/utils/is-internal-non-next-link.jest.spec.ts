// Generated from is-internal-non-next-link.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { describe, expect, it } from '@jest/globals';
import { isInternalNonNextLink } from './is-internal-non-next-link';

describe('isInternalNonNextLink', () => {
    it.each([
        'mailto:info@example.com',
        'tel:+15555550100',
        'sms:+15555550100',
        'whatsapp://send?phone=15555550100',
        'MAILTO:info@example.com',
        '#intro',
    ])('keeps %s out of Next routing', href => {
        expect(isInternalNonNextLink(href)).toBe(true);
    });

    it.each(['/about', '?page=2', 'https://example.com/contact'])('leaves the page link %s to Next routing', href => {
        expect(isInternalNonNextLink(href)).toBe(false);
    });

    it('leaves a page link to Next routing when its query mentions tel:', () => {
        expect(isInternalNonNextLink('/contact?via=tel:')).toBe(false);
    });
});
