import type { FieldError } from '@/types/field-error';

/** A field's errors as a list, empty without an error. An empty text stays in it: that's an error too. */
export function toErrorList(error: FieldError | undefined): string[] {
    return [error ?? []].flat();
}
