// Generated from get-image-data.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { describe, expect, it } from '@jest/globals';
import { getImageData } from './get-image-data';

const STATIC_IMAGE = { src: '/images/static.jpg', width: 600, height: 900 };

describe('getImageData', () => {
    it('returns a URL string with the width and height passed', () => {
        expect(getImageData({ src: '/images/url.jpg', alt: '', width: 600, height: 900 })).toEqual({
            src: '/images/url.jpg',
            width: 600,
            height: 900,
        });
    });

    it('returns a width and height passed as strings as numbers', () => {
        expect(getImageData({ src: '/images/url.jpg', alt: '', width: '600', height: '900' })).toEqual({
            src: '/images/url.jpg',
            width: 600,
            height: 900,
        });
    });

    it('returns the data of a static import', () => {
        expect(getImageData({ src: STATIC_IMAGE, alt: '' })).toEqual(STATIC_IMAGE);
    });

    it('returns the data of a static require', () => {
        expect(getImageData({ src: { default: STATIC_IMAGE }, alt: '' })).toEqual(STATIC_IMAGE);
    });

    it('takes a width and height passed over those of a static import', () => {
        expect(getImageData({ src: STATIC_IMAGE, alt: '', width: 300, height: 450 })).toEqual({
            src: '/images/static.jpg',
            width: 300,
            height: 450,
        });
    });
});
