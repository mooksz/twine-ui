// Generated from style-to-string.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import type { CSSProperties } from 'react';
import { styleToString } from './style-to-string';

describe('styleToString', () => {
    it('writes every property as a CSS declaration', () => {
        expect(styleToString({ width: '50%', height: '10rem' })).toBe('width: 50%; height: 10rem;');
    });

    it('writes a property name in kebab-case', () => {
        expect(styleToString({ backgroundColor: 'red' })).toBe('background-color: red;');
    });

    it('starts a vendor-prefixed property with a dash', () => {
        expect(styleToString({ WebkitLineClamp: 2, msTransform: 'none' })).toBe(
            '-webkit-line-clamp: 2; -ms-transform: none;',
        );
    });

    it('writes a number as pixels', () => {
        expect(styleToString({ width: 200 })).toBe('width: 200px;');
    });

    it('writes a number without a unit for a property that takes none', () => {
        expect(styleToString({ opacity: 0.5, lineHeight: 2 })).toBe('opacity: 0.5; line-height: 2;');
    });

    it('keeps a zero', () => {
        expect(styleToString({ margin: 0, opacity: 0 })).toBe('margin: 0; opacity: 0;');
    });

    it('leaves a custom property as it is', () => {
        expect(styleToString({ '--columnCount': 3 } as CSSProperties)).toBe('--columnCount: 3;');
    });

    it('leaves out a property without a value', () => {
        expect(styleToString({ width: undefined, color: '', height: '10rem' })).toBe('height: 10rem;');
    });

    it('is empty without any values', () => {
        expect(styleToString({ width: undefined })).toBe('');
    });
});
