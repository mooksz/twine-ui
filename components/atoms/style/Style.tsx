import { styleToString } from '@/utils/style-to-string';
import { CSSProperties } from 'react';

type Style = {
    style: CSSProperties;
    selector: string;
};

type StyleProps = { styles: Style[] };

export function Style(props: Readonly<StyleProps>) {
    const { styles } = props;

    return (
        <style>
            {styles.map(style => {
                const { style: styles, selector } = style;

                const styleString = styleToString(styles);

                if (!styleString) return null;

                return `.${selector} { ${styleString} }`;
            })}
        </style>
    );
}
