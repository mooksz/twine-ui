import { type Context, use } from 'react';

export function useContextOrDie<T>(context: Context<T | undefined>) {
    const value = use(context);

    if (value === undefined) throw new Error(`${context.displayName ?? 'Context'} is used outside its provider.`);

    return value;
}
