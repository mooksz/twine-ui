import { renderHook } from '@testing-library/react';
import { createContext, type ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { useContextOrDie } from './use-context-or-die';

const ExampleContext = createContext<string | null | undefined>(undefined);
ExampleContext.displayName = 'ExampleContext';
const UnnamedContext = createContext<string | undefined>(undefined);

describe('useContextOrDie', () => {
    it('returns the value of the nearest provider', () => {
        const { result } = renderHook(() => useContextOrDie(ExampleContext), {
            wrapper: ({ children }: { children: ReactNode }) => (
                <ExampleContext value="example">{children}</ExampleContext>
            ),
        });

        expect(result.current).toBe('example');
    });

    it('returns null when the provider gives null', () => {
        const { result } = renderHook(() => useContextOrDie(ExampleContext), {
            wrapper: ({ children }: { children: ReactNode }) => (
                <ExampleContext value={null}>{children}</ExampleContext>
            ),
        });

        expect(result.current).toBeNull();
    });

    it('throws outside a provider, naming the context', () => {
        vi.spyOn(console, 'error').mockImplementation(() => {});

        const renderOutsideProvider = () => renderHook(() => useContextOrDie(ExampleContext));

        expect(renderOutsideProvider).toThrow('ExampleContext');
    });

    it("names a context without a displayName 'Context' in its error", () => {
        vi.spyOn(console, 'error').mockImplementation(() => {});

        const renderOutsideProvider = () => renderHook(() => useContextOrDie(UnnamedContext));

        expect(renderOutsideProvider).toThrow('Context is used outside its provider.');
    });
});
