type AttributeSelectorOptions = {
    attribute: string;
    value: string | number | undefined;
};

export function toAttributeSelector(options: AttributeSelectorOptions) {
    const { attribute, value } = options;

    if (value === undefined) return undefined;

    /**
     * A quote, backslash or line break in the value would break the selector, so each is replaced by its CSS code:
     * `"` becomes `\22 `. We can't use `CSS.escape`, because it doesn't exist on the server.
     */
    const escapedValue = String(value).replace(
        /["\\\n\r\f]/g,
        character => `\\${character.codePointAt(0)!.toString(16)} `,
    );

    return `[${attribute}="${escapedValue}"]`;
}
