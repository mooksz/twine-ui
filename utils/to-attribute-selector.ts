type AttributeSelectorOptions = {
    attribute: string;
    value: string | undefined;
};

/** Selects the elements whose attribute has exactly this value. Escapes what would end the CSS string early. */
export function toAttributeSelector(options: AttributeSelectorOptions) {
    const { attribute, value } = options;
    const escapedValue = String(value).replace(
        /["\\\n\r\f]/g,
        character => `\\${character.charCodeAt(0).toString(16)} `,
    );

    return `[${attribute}="${escapedValue}"]`;
}
