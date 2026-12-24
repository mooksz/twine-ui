/**
 * An element's props without `style`, which is then a type error, also in what a callback returns.
 * A mapped type and not `OmitStrict`, which would add a `style` row to the props table in Storybook.
 */
export type WithoutStyle<Props> = { [Key in keyof Props]: Key extends 'style' ? never : Props[Key] };
