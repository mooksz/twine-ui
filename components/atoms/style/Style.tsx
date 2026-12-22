'use client';

import { use, type CSSProperties } from 'react';
import { CSPContext } from '@/providers/csp-provider/csp-context';
import { styleToString } from '@/utils/style-to-string';

type StyleRule = {
    style: CSSProperties;
    /** Any CSS selector, written in full: `.card`, `.card .title`. Without one, the rule is left out. */
    selector: string | undefined;
};

type StyleProps = { styles: StyleRule[] };

export function Style(props: Readonly<StyleProps>) {
    const { styles } = props;
    const { nonce } = use(CSPContext);

    const rules = styles
        .map(({ selector, style }) => ({ selector, declarations: styleToString(style) }))
        .filter(({ selector, declarations }) => selector && declarations)
        .map(({ selector, declarations }) => `${selector} { ${declarations} }`)
        .join(' ');

    if (!rules) return null;

    return <style nonce={nonce}>{rules}</style>;
}
