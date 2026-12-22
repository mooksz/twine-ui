import type { CSSProperties } from 'react';
import { styleToString } from '@/utils/style-to-string';

type StyleRule = {
    style: CSSProperties;
    /** Any CSS selector, written in full: `.card`, `.card .title`. */
    selector: string;
};

type StyleProps = { styles: StyleRule[] };

export function Style(props: Readonly<StyleProps>) {
    const { styles } = props;

    const rules = styles
        .map(({ selector, style }) => ({ selector, declarations: styleToString(style) }))
        .filter(({ declarations }) => declarations)
        .map(({ selector, declarations }) => `${selector} { ${declarations} }`)
        .join(' ');

    if (!rules) return null;

    return <style>{rules}</style>;
}
