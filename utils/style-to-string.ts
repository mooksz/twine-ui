import { CSSProperties } from 'react';

export function styleToString(style: CSSProperties) {
    return Object.entries(style)
        .filter(([, value]) => value)
        .map(([key, value]) => `${key}: ${value};`);
}
