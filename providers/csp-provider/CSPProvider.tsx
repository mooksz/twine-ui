'use client';

import { CSPProvider as BaseCSPProvider } from '@base-ui/react/csp-provider';
import { type ReactNode, useMemo } from 'react';
import { CSPContext } from './csp-context';

type CSPProviderProps = {
    /** The nonce in the page's Content-Security-Policy header, new for every request. */
    nonce?: string;
    children: ReactNode;
};

/** Gives the page's nonce to every `<style>` tag that our components and Base UI's render. */
export function CSPProvider(props: Readonly<CSPProviderProps>) {
    const { nonce, children } = props;
    const contextValue = useMemo(() => ({ nonce }), [nonce]);

    return (
        <CSPContext value={contextValue}>
            <BaseCSPProvider nonce={nonce}>{children}</BaseCSPProvider>
        </CSPContext>
    );
}
