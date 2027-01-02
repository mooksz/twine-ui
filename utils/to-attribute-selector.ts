type AttributeSelectorOptions = {
    attribute: string;
    value: string | number | undefined;
};

export function toAttributeSelector(options: AttributeSelectorOptions) {
    const { attribute, value } = options;

    if (value === undefined) return undefined;

    /**
     * A quote, backslash or line break in the value would break the selector, and its styles wouldn't apply. So each
     * is written as its CSS code: `"` becomes `\22 `. The browser has `CSS.escape` for this, but this also runs on the
     * server, which doesn't.
     */
    const escapedValue = String(value).replace(
        /["\\\n\r\f]/g,
        character => `\\${character.codePointAt(0)!.toString(16)} `,
    );

    return `[${attribute}="${escapedValue}"]`;
}
