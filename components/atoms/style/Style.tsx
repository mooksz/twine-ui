import type { CSSProperties } from 'react';
import { styleToString } from '@/utils/style-to-string';

type StyleRule = {
    style: CSSProperties;
    /** A class name, without the dot. */
    selector: string;
};

type StyleProps = { styles: StyleRule[] };

export function Style(props: Readonly<StyleProps>) {
    const { styles } = props;

    const css = styles
        .map(({ selector, style }) => ({ selector, declarations: styleToString(style) }))
        .filter(({ declarations }) => declarations)
        .map(({ selector, declarations }) => `.${selector} { ${declarations} }`)
        .join(' ');

    if (!css) return null;

    return <style>{css}</style>;
}
