import { type Context, use } from 'react';

export function useContextOrDie<T>(context: Context<T | null>) {
    const value = use(context);

    if (value === null) throw new Error(`${context.displayName ?? 'Context'} is used outside its provider.`);

    return value;
}
