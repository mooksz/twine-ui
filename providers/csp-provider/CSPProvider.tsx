'use client';

import { CSPProvider as BaseCSPProvider } from '@base-ui/react/csp-provider';
import { type ReactNode, useState } from 'react';
import { CSPContext } from './csp-context';

type CSPProviderProps = {
    /** The nonce in the page's Content-Security-Policy header, new for every request. */
    nonce?: string;
    children: ReactNode;
};

/** Gives the page's nonce to every `<style>` tag that our components and Base UI's render. */
export function CSPProvider(props: Readonly<CSPProviderProps>) {
    const { nonce, children } = props;
    /*
     * router.refresh() is a new request: it re-renders the layout, which reads the headers again and
     * passes in the nonce of that request. The browser doesn't respect that new nonce, only the one the
     * page was loaded with. So we explicitly ignore it, by keeping the first nonce in state.
     */
    const [contextValue] = useState({ nonce });

    return (
        <CSPContext value={contextValue}>
            <BaseCSPProvider nonce={contextValue.nonce}>{children}</BaseCSPProvider>
        </CSPContext>
    );
}
