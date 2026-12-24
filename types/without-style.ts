/**
 * An element's props without `style`. Passing it is a type error, and so is returning it from a callback.
 * Unlike with `OmitStrict`, Storybook's props table doesn't get a `style` row.
 */
export type WithoutStyle<Props> = { [Key in keyof Props]: Key extends 'style' ? never : Props[Key] };
