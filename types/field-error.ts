/** A field's message or messages. An empty text is an error without a message, `null` is no error (ADR 0001). */
export type FieldError = string | string[] | null;
