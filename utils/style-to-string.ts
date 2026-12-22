import type { CSSProperties } from 'react';
import { UNITLESS_CSS_PROPERTIES } from '@/consts/unitless-css-properties';

function isCustomProperty(property: string) {
    return property.startsWith('--');
}

function toCssProperty(property: string) {
    if (isCustomProperty(property)) return property;

    return property.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`).replace(/^ms-/, '-ms-');
}

function toCssValue(property: string, value: string | number) {
    const isUnitless = value === 0 || isCustomProperty(property) || UNITLESS_CSS_PROPERTIES.has(property);

    return typeof value === 'number' && !isUnitless ? `${value}px` : value;
}

/** Writes a `style` object as CSS declarations, the way React writes its `style` prop. */
export function styleToString(style: CSSProperties) {
    return Object.entries(style)
        .filter(([, value]) => value !== undefined && value !== null && value !== '')
        .map(([property, value]) => `${toCssProperty(property)}: ${toCssValue(property, value)};`)
        .join(' ');
}
