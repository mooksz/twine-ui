/**
 * Leaves props out like `Omit`, and also makes them a type error in a spread and in what a callback returns: there,
 * TypeScript doesn't report a prop that isn't in the type.
 */
export type OmitStrict<Props, Keys extends PropertyKey> = Omit<Props, Keys> & Partial<Record<Keys, never>>;
