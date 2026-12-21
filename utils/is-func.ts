export function isFunc(value: unknown): value is (...args: never[]) => unknown {
    return typeof value === 'function';
}
