'use client';

import { CSPProvider as BaseCSPProvider } from '@base-ui/react/csp-provider';
import { type ReactNode, useState } from 'react';
import { CSPContext } from './csp-context';

type CSPProviderProps = {
    /** The nonce in the page's Content-Security-Policy header, new for every request. */
    nonce?: string;
    children: ReactNode;
};

/**
 * Gives the page's nonce to every `<style>` tag that our components and Base UI's render.
 *
 * Keeps the first nonce it gets: a refresh of the route renders the layout with a new one, but the
 * browser goes by the CSP header the page was loaded with.
 */
export function CSPProvider(props: Readonly<CSPProviderProps>) {
    const { nonce, children } = props;
    const [contextValue] = useState({ nonce });

    return (
        <CSPContext value={contextValue}>
            <BaseCSPProvider nonce={contextValue.nonce}>{children}</BaseCSPProvider>
        </CSPContext>
    );
}
