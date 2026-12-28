/** Whether a field's `error` has a message to show: an empty one isn't an error. */
export function hasErrorMessage(error?: string | string[]) {
    return [error].flat().some(message => !!message);
}
