import css from './ColorSwatches.module.scss';

type ColorSwatchesProps = {
    /** Colour custom properties, e.g. `--clr-primary`. */
    tokens: readonly string[];
};

/** A swatch per colour token, with its name and the value the page resolves it to. */
export function ColorSwatches(props: Readonly<ColorSwatchesProps>) {
    const { tokens } = props;

    const rootStyle = getComputedStyle(document.documentElement);

    return (
        <ul className={css['color-swatches']}>
            {tokens.map(token => (
                <li key={token} className={css['color-swatch']}>
                    {/* Story-only code can't import the Style Atom. */}
                    {/* eslint-disable-next-line no-restricted-syntax */}
                    <span className={css.swatch} style={{ backgroundColor: `var(${token})` }} />
                    <code className={css.name}>{token}</code>
                    <span className={css.value}>{rootStyle.getPropertyValue(token).trim()}</span>
                </li>
            ))}
        </ul>
    );
}
