import type { CSSProperties } from 'react';

/**
 * CSS properties that take a plain number. styleToString writes a number as
 * pixels (`width: 200` becomes `200px`), as React's `style` prop does. For these
 * that would be invalid (`opacity: 0.5px`) or mean something else (`line-height: 2px`),
 * so their number stays as it is.
 */
const UNITLESS_CSS_PROPERTIES = new Set([
    'animationIterationCount',
    'aspectRatio',
    'borderImageOutset',
    'borderImageSlice',
    'borderImageWidth',
    'columnCount',
    'columns',
    'fillOpacity',
    'flex',
    'flexGrow',
    'flexShrink',
    'floodOpacity',
    'fontWeight',
    'gridArea',
    'gridColumn',
    'gridColumnEnd',
    'gridColumnStart',
    'gridRow',
    'gridRowEnd',
    'gridRowStart',
    'lineClamp',
    'lineHeight',
    'opacity',
    'order',
    'orphans',
    'scale',
    'stopOpacity',
    'strokeDasharray',
    'strokeDashoffset',
    'strokeMiterlimit',
    'strokeOpacity',
    'strokeWidth',
    'tabSize',
    'WebkitLineClamp',
    'widows',
    'zIndex',
    'zoom',
]);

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
