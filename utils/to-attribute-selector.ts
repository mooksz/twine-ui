type AttributeSelectorOptions = {
    attribute: string;
    value: string | number | undefined;
};

export function toAttributeSelector(options: AttributeSelectorOptions) {
    const { attribute, value } = options;

    if (value === undefined) return undefined;

    const escapedValue = String(value).replace(
        /["\\\n\r\f]/g,
        character => `\\${character.charCodeAt(0).toString(16)} `,
    );

    return `[${attribute}="${escapedValue}"]`;
}
