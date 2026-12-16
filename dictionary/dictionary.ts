import { MESSAGES } from './messages';

type MessageTree = { readonly [key: string]: string | MessageTree };

// Every dot-notation path to a message, e.g. 'errors.required'.
type MessageKey<T> = {
    [K in keyof T & string]: T[K] extends string ? K : `${K}.${MessageKey<T[K]>}`;
}[keyof T & string];

/**
 * The message at a dot-notation key: MessageAt<typeof MESSAGES, 'errors.tooShort'> is
 * 'Use at least {minLength} characters.', so its placeholders can be read from the type.
 */
type MessageAt<T, Key> = Key extends `${infer Head}.${infer Rest}`
    ? Head extends keyof T
        ? MessageAt<T[Head], Rest>
        : never
    : Key extends keyof T
      ? T[Key]
      : never;

// The {placeholder} names in a message.
type Placeholders<Message> = Message extends `${string}{${infer Name}}${infer Rest}`
    ? Name | Placeholders<Rest>
    : never;

// A message with placeholders needs a value for each, one without takes none.
type DictionaryValues<Messages, Key> = [Placeholders<MessageAt<Messages, Key>>] extends [never]
    ? []
    : [values: Record<Placeholders<MessageAt<Messages, Key>>, string | number>];

/**
 * Builds a dictionary function for the given messages. The app only uses the one
 * below, for MESSAGES; the spec builds its own, so it doesn't depend on the copy.
 */
export function createDictionary<const Messages extends MessageTree>(messages: Messages) {
    return function dictionary<Key extends MessageKey<Messages>>(
        key: Key,
        ...[values]: DictionaryValues<Messages, Key>
    ) {
        const message = key
            .split('.')
            .reduce<unknown>((node, part) => (node as Record<string, unknown>)?.[part], messages);

        if (typeof message !== 'string') throw new Error(`No message for ${key}`);

        const placeholderValues: Record<string, string | number> = values ?? {};

        return message.replace(/\{(\w+)\}/g, (placeholder, name: string) =>
            Object.hasOwn(placeholderValues, name) ? String(placeholderValues[name]) : placeholder,
        );
    };
}

/**
 * The message for a key, with its {placeholders} filled in:
 * dictionary('errors.tooShort', { minLength: 10 }) → 'Use at least 10 characters.'
 */
export const dictionary = createDictionary(MESSAGES);
